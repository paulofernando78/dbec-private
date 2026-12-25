// Gera o MP3 de narração de cada seção dos audiobooks, um arquivo por seção, com
// a voz de narrador configurada (a mesma do livro inteiro). O texto vem do
// próprio bloco (`text:`), sem as aspas que marcam os trechos clicáveis.
//
// Uso:
//   node ./scripts/generate-audiobook-audio.mjs --level starter
//   node ./scripts/generate-audiobook-audio.mjs --book flying-home --limit 3
//   node ./scripts/generate-audiobook-audio.mjs --level starter --dry-run
import { execFile } from "node:child_process";
import { mkdtemp, mkdir, readdir, readFile, rm, stat, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, dirname, resolve } from "node:path";
import { promisify } from "node:util";

import { synthesizeDictionaryTts } from "../functions/_dictionary-tts.mjs";
import { chunkText } from "../shared/text-chunks.mjs";

const runFile = promisify(execFile);
const projectRoot = resolve(import.meta.dirname, "..");
const dataDir = resolve(projectRoot, "app/data/skills/listening/audiobooks");
const mediaDir = resolve(projectRoot, "local-media/audio/skills/listening/audiobooks");
const mp3Bitrate = "48k";

const args = process.argv.slice(2);
const readArg = (name, fallback) => {
  const index = args.indexOf(`--${name}`);
  return index >= 0 && args[index + 1] ? args[index + 1] : fallback;
};
const hasFlag = (name) => args.includes(`--${name}`);

const level = readArg("level", "starter");
const onlyBook = readArg("book", null);
const limit = Number(readArg("limit", "0")) || 0;
const concurrency = Math.max(1, Number(readArg("concurrency", "4")) || 4);
const dryRun = hasFlag("dry-run");

const levelLabels = {
  starter: "starter",
  beginner: "beginner",
  elementary: "elementary",
  "pre-intermediate": "pre-intermediate",
  "lower-intermediate": "low-intermediate",
  intermediate: "intermediate",
  "upper-intermediate": "upper-intermediate",
  advanced: "advanced",
};

const readVariables = async () => {
  try {
    const source = await readFile(resolve(projectRoot, ".dev.vars"), "utf8");
    const env = {};
    for (const line of source.split("\n")) {
      const match = line.match(/^([A-Z0-9_]+)=(.*)$/);
      if (match) env[match[1]] = match[2].trim();
    }
    return env;
  } catch {
    return {};
  }
};

/** Extrai o texto de cada seção a partir dos arquivos de dados. */
const readBookSections = async (filePath) => {
  const source = await readFile(filePath, "utf8");
  const sections = [];
  const pattern = /id:\s*"([^"]+)"/g;
  const marks = [];
  let match;

  while ((match = pattern.exec(source))) {
    marks.push({ id: match[1], from: pattern.lastIndex });
  }

  marks.forEach((mark, index) => {
    const body = source.slice(mark.from, index + 1 < marks.length ? marks[index + 1].from : source.length);
    const textMatch = /text:\s*([`"'])/.exec(body);
    if (!textMatch) return;

    const quote = textMatch[1];
    let cursor = mark.from + textMatch.index + textMatch[0].length;
    let value = "";

    while (cursor < source.length) {
      const char = source[cursor];
      if (char === "\\") {
        value += source[cursor + 1] ?? "";
        cursor += 2;
        continue;
      }
      if (char === quote) break;
      value += char;
      cursor += 1;
    }

    const text = chunkText(value).replace(/\s+/g, " ").trim();
    if (text) sections.push({ id: mark.id, text });
  });

  return sections;
};

const wavToMp3 = async (audio) => {
  const directory = await mkdtemp(resolve(tmpdir(), "dbec-audiobook-"));

  try {
    const input = resolve(directory, "input.wav");
    const output = resolve(directory, "output.mp3");
    await writeFile(input, audio);
    await runFile(
      "ffmpeg",
      [
        "-hide_banner",
        "-v",
        "error",
        "-y",
        "-i",
        input,
        "-codec:a",
        "libmp3lame",
        "-b:a",
        mp3Bitrate,
        "-ac",
        "1",
        "-ar",
        "24000",
        output,
      ],
      { timeout: 30_000 },
    );
    const mp3 = await readFile(output);
    return mp3.length ? mp3 : null;
  } finally {
    await rm(directory, { recursive: true, force: true }).catch(() => {});
  }
};

const exists = async (path) => {
  try {
    return (await stat(path)).size > 0;
  } catch {
    return false;
  }
};

const sleep = (ms) => new Promise((done) => setTimeout(done, ms));

const env = await readVariables();
if (!env.GEMINI_API_KEY) {
  console.error("GEMINI_API_KEY não encontrada em .dev.vars");
  process.exit(1);
}

// A voz de narrador depende dessas variáveis, então o script precisa ser
// explícito sobre o ambiente que está usando.
console.log(
  `Voz: ${env.GEMINI_TTS_AUDIOBOOK_VOICE || "Algieba (padrão)"} • Modelo: ${env.GEMINI_TTS_AUDIOBOOK_MODEL || env.GEMINI_TTS_MODELS?.split(",")[0] || "padrão"}`,
);

const levelDir = resolve(dataDir, level);
const audioLevel = levelLabels[level] ?? level;
const files = (await readdir(levelDir))
  .filter((file) => file.endsWith(".ts"))
  .filter((file) => !file.startsWith("blank") && !file.includes("segments"))
  .filter((file) => !onlyBook || file === `${onlyBook}.ts`)
  .sort();

const jobs = [];
for (const file of files) {
  const slug = file.replace(/\.ts$/, "");
  const sections = await readBookSections(resolve(levelDir, file));
  for (const section of sections) {
    jobs.push({
      slug,
      sectionId: section.id,
      text: section.text,
      target: resolve(mediaDir, audioLevel, slug, `${section.id}.mp3`),
    });
  }
}

const pending = [];
for (const job of jobs) {
  if (await exists(job.target)) continue;
  pending.push(job);
}

console.log(
  `${files.length} livros • ${jobs.length} seções • ${jobs.length - pending.length} já têm áudio • ${pending.length} para gerar`,
);

if (dryRun) {
  for (const job of pending.slice(0, limit || pending.length)) {
    console.log(`${job.slug}/${job.sectionId}.mp3 — ${job.text.slice(0, 90)}`);
  }
  process.exit(0);
}

const queue = limit > 0 ? pending.slice(0, limit) : pending;
const total = queue.length;
let done = 0;
let failed = 0;

const generate = async (job) => {
  const folder = `skills/listening/audiobooks/${audioLevel}/${job.slug}`;

  for (let attempt = 1; attempt <= 3; attempt += 1) {
    const result = await synthesizeDictionaryTts(job.text, env, {}, { folder });

    if (result && "audio" in result) {
      const mp3 = await wavToMp3(result.audio);
      if (!mp3) throw new Error("MP3 conversion failed");

      await mkdir(dirname(job.target), { recursive: true });
      await writeFile(job.target, mp3);
      return;
    }

    if (result?.cooldown) await sleep(5_000 * attempt);
    else await sleep(1_500 * attempt);
  }

  throw new Error("TTS unavailable");
};

const worker = async () => {
  for (;;) {
    const job = queue.shift();
    if (!job) return;

    try {
      await generate(job);
      done += 1;
      if (done % 10 === 0 || done === total) {
        console.log(`  ${done}/${total} gerados`);
      }
    } catch (error) {
      failed += 1;
      console.warn(
        `  falhou ${job.slug}/${job.sectionId}: ${error.message}`,
      );
    }
  }
};

await Promise.all(Array.from({ length: concurrency }, () => worker()));

console.log(`Concluído: ${done} gerados, ${failed} falharam.`);
if (failed > 0) process.exitCode = 1;
