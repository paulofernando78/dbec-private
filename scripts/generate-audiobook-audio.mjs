// Gera o MP3 de narração de cada seção dos audiobooks com a mesma voz Fish
// Audio do dicionário. Seções com `sentences` recebem os clipes
// rápidos `{section}/sentence-N.mp3` na raiz da seção (fala corrida da página e
// coelho); a versão lenta do player “Sentence by sentence” (tartaruga) fica em
// `{section}/sentence-by-sentence/`. As demais recebem `{section}.mp3`.
//
// Uso:
//   node ./scripts/generate-audiobook-audio.mjs --level starter
//   node ./scripts/generate-audiobook-audio.mjs --book flying-home --limit 3
//   node ./scripts/generate-audiobook-audio.mjs --level starter --dry-run
//   node ./scripts/generate-audiobook-audio.mjs --existing --force
import { execFile } from "node:child_process";
import { mkdtemp, mkdir, readdir, readFile, rm, stat, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, dirname, resolve } from "node:path";
import { promisify } from "node:util";

import {
  resolveDictionaryModel,
  resolveDictionarySpeed,
  resolveTtsVoice,
  synthesizeDictionaryTts,
} from "../functions/_dictionary-tts.mjs";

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
const force = hasFlag("force");
const onlyExisting = hasFlag("existing");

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

const readQuotedValue = (source, from, field = "prose") => {
  const textMatch = new RegExp(
    `(?:^|[^A-Za-z0-9_$])["']?${field}["']?:\\s*([\`"'])`,
  ).exec(source.slice(from));
  if (!textMatch) return null;
  const quote = textMatch[1];
  let cursor = from + textMatch.index + textMatch[0].length;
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

  return value;
};

const plainText = (value) => {
  if (typeof value === "string") return value;
  if (Array.isArray(value)) return value.map(plainText).join("");
  if (value && typeof value === "object") {
    if (Array.isArray(value.parts)) return value.parts.map(plainText).join("");
    return typeof value.part === "string" ? value.part : "";
  }
  return "";
};

const readSentences = (source) => {
  const pattern = /sentences:\s*sentenceTracks\(\s*"([^"]+)"\s*,\s*\[/g;
  const result = new Map();
  let match;

  while ((match = pattern.exec(source))) {
    const bodyStart = pattern.lastIndex;
    let depth = 1;
    let index = bodyStart;
    let quote = null;

    while (index < source.length && depth > 0) {
      const char = source[index];

      if (quote) {
        if (char === "\\") index += 1;
        else if (char === quote) quote = null;
      } else if (char === '"' || char === "'" || char === "`") {
        quote = char;
      } else if (char === "[") depth += 1;
      else if (char === "]") depth -= 1;

      index += 1;
    }

    const body = source.slice(bodyStart, index - 1);
    const sentences = new Function(
      "underline",
      `return [${body}]`,
    )((part) => ({ part, type: "underline" }));
    result.set(
      match[1],
      sentences
        .map((sentence) => {
          if (Array.isArray(sentence)) {
            return sentence.map((segment) => plainText(segment.text)).join(" ");
          }
          if (sentence && typeof sentence === "object") {
            if (Array.isArray(sentence.segments)) {
              return sentence.segments
                .map((segment) => plainText(segment.text))
                .join(" ");
            }
            if (typeof sentence.text === "string") return sentence.text;
          }
          return String(sentence);
        })
        .map((sentence) => sentence.replace(/\s+/g, " ").trim())
        .filter(Boolean),
    );
  }

  return result;
};

/** Extrai o texto e as frases de cada seção a partir dos arquivos de dados. */
const readBookSections = async (filePath) => {
  const source = await readFile(filePath, "utf8");
  const sections = [];
  const pattern = /["']?id["']?\s*:\s*"([^"]+)"/g;
  const marks = [];
  let match;

  while ((match = pattern.exec(source))) {
    marks.push({ id: match[1], from: pattern.lastIndex });
  }

  const sentencesBySection = readSentences(source);

  marks.forEach((mark, index) => {
    const body = source.slice(mark.from, index + 1 < marks.length ? marks[index + 1].from : source.length);
    // Seções em prosa usam `prose: "..."`. Seções com blocos usam
    // `prose: [{ text: "..." }, ...]`; nesse caso lemos o primeiro bloco de
    // texto, como antes, para manter a narração da seção.
    const prose =
      readQuotedValue(body, 0, "prose") ?? readQuotedValue(body, 0, "text");
    const sentences = sentencesBySection.get(mark.id) ?? [];
    if (prose === null && sentences.length === 0) return;

    sections.push({
      id: mark.id,
      prose: prose === null ? "" : prose.replace(/\s+/g, " ").trim(),
      sentences,
    });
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
if (!env.FISH_API_KEY) {
  console.error("FISH_API_KEY não encontrada em .dev.vars");
  process.exit(1);
}

// A voz vem das mesmas variáveis do dicionário, então o script precisa ser
// explícito sobre o ambiente que está usando.
const narrator = resolveTtsVoice(env);
console.log(
  `Voz: ${narrator.voice} • Modelo: ${resolveDictionaryModel(env)} • Velocidade: ${resolveDictionarySpeed(env)}`,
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
    if (section.sentences.length > 0) {
      section.sentences.forEach((text, index) => {
        const target = resolve(
          mediaDir,
          audioLevel,
          slug,
          section.id,
          `sentence-${index + 1}.mp3`,
        );
        jobs.push({
          slug,
          sectionId: section.id,
          label: `${section.id}/sentence-${index + 1}`,
          text,
          target,
        });
      });
    } else if (section.prose) {
      jobs.push({
        slug,
        sectionId: section.id,
        label: section.id,
        text: section.prose,
        target: resolve(mediaDir, audioLevel, slug, `${section.id}.mp3`),
      });
    }
  }
}

const pending = [];
let withAudio = 0;
for (const job of jobs) {
  const hasAudio = await exists(job.target);
  if (hasAudio) withAudio += 1;
  if (onlyExisting && !hasAudio) continue;
  if (!force && hasAudio) continue;
  pending.push(job);
}

console.log(
  `${files.length} livros • ${jobs.length} áudios • ${withAudio} já têm áudio • ${pending.length} para gerar`,
);

if (dryRun) {
  for (const job of pending.slice(0, limit || pending.length)) {
    console.log(`${job.slug}/${job.label}.mp3 — ${job.text.slice(0, 90)}`);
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
      // O Fish Audio devolve MP3 pronto; só converte se o provider mandar WAV.
      const contentType = (result.contentType || "")
        .split(";")[0]
        .trim()
        .toLowerCase();
      const mp3 =
        contentType === "audio/mpeg" || contentType === "audio/mp3"
          ? Buffer.from(
              result.audio instanceof Uint8Array
                ? result.audio
                : new Uint8Array(result.audio),
            )
          : await wavToMp3(result.audio);
      if (!mp3?.length) throw new Error("MP3 conversion failed");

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
        `  falhou ${job.slug}/${job.label}: ${error.message}`,
      );
    }
  }
};

await Promise.all(Array.from({ length: concurrency }, () => worker()));

console.log(`Concluído: ${done} gerados, ${failed} falharam.`);
if (failed > 0) process.exitCode = 1;
