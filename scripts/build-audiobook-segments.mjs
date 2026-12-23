// Preenche os tempos dos segmentos de cada frase direto no arquivo do livro,
// medidos a partir do MP3 da frase.
//
// A divisão segue as pausas reais da narração: cada pausa encerra um grupo e o
// grupo seguinte começa no fim da pausa. Trechos longos sem pausa são
// subdivididos em grupos de até `maxWords` palavras, com tempos proporcionais.
import { execFile } from "node:child_process";
import { readdir, readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { promisify } from "node:util";

const runFile = promisify(execFile);
const projectRoot = resolve(import.meta.dirname, "..");
const dataDir = resolve(projectRoot, "app/data/skills/listening/audiobooks");
const mediaRoot = resolve(projectRoot, "local-media/audio/skills/listening/audiobooks");

const args = process.argv.slice(2);
const readArg = (name, fallback) => {
  const index = args.indexOf(`--${name}`);
  return index >= 0 && args[index + 1] ? args[index + 1] : fallback;
};

const level = readArg("level", "starter");
const onlyBook = readArg("book", null);
const maxWords = Number(readArg("max-words", "3")) || 3;
const write = args.includes("--write");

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

const readBookSentences = async (filePath) => {
  const source = await readFile(filePath, "utf8");
  const sections = [];
  const pattern = /sentences:\s*sentenceTracks\(\s*"([^"]+)"\s*,\s*\[/g;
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
    const rawSentences = new Function(`return [${body}]`)();
    sections.push({
      id: match[1],
      sentences: rawSentences.map((sentence) =>
        (Array.isArray(sentence)
          ? sentence.map((segment) => segment.text).join(" ")
          : String(sentence)
        )
          .replace(/\s+/g, " ")
          .trim(),
      ),
      segments: rawSentences.map((sentence) =>
        Array.isArray(sentence) ? sentence : undefined,
      ),
    });
  }

  return sections;
};

const durationOf = async (file) => {
  try {
    const { stdout } = await runFile("ffprobe", [
      "-v",
      "error",
      "-show_entries",
      "format=duration",
      "-of",
      "default=nw=1:nk=1",
      file,
    ]);
    const value = Number.parseFloat(stdout.trim());
    return Number.isFinite(value) ? value : 0;
  } catch {
    return 0;
  }
};

const speechRuns = async (file, duration) => {
  let stderr = "";
  try {
    const result = await runFile(
      "ffmpeg",
      [
        "-hide_banner",
        "-i",
        file,
        "-af",
        "silencedetect=noise=-30dB:d=0.12",
        "-f",
        "null",
        "-",
      ],
      { maxBuffer: 10 * 1024 * 1024 },
    );
    stderr = result.stderr ?? "";
  } catch (error) {
    stderr = error.stderr ?? "";
  }

  const silences = [];
  let pending = null;
  for (const line of stderr.split("\n")) {
    const start = line.match(/silence_start:\s*([0-9.]+)/);
    const end = line.match(/silence_end:\s*([0-9.]+)/);
    if (start) pending = Number.parseFloat(start[1]);
    if (end && pending !== null) {
      silences.push([pending, Number.parseFloat(end[1])]);
      pending = null;
    }
  }
  if (pending !== null) silences.push([pending, duration]);

  const runs = [];
  let cursor = 0;
  for (const [silenceStart, silenceEnd] of silences) {
    if (silenceStart - cursor > 0.05) runs.push([cursor, silenceStart]);
    cursor = Math.max(cursor, silenceEnd);
  }
  if (duration - cursor > 0.05) runs.push([cursor, duration]);

  return runs.length > 0 ? runs : [[0, duration]];
};

/** Peso aproximado do tempo falado: dígitos soam como vários fonemas. */
const wordWeight = (word) =>
  word.replace(/[^A-Za-z0-9']/g, "").length + (word.match(/\d/g)?.length ?? 0) * 5;

/**
 * Estimativa usada enquanto o MP3 da frase não existe: divide a frase em
 * grupos de até `maxWords` e distribui os tempos por peso falado.
 */
const estimateChunks = (words) => {
  const chunks = [];
  let time = 0;

  for (let index = 0; index < words.length; index += maxWords) {
    const group = words.slice(index, index + maxWords);
    chunks.push({
      text: group.join(" "),
      start: Math.round(time * 100) / 100,
    });

    for (const word of group) {
      time += 0.35 + 0.06 * wordWeight(word);
    }

    if (/[,;:]$/.test(group.at(-1) ?? "")) time += 0.4;
    else if (/[.!?]$/.test(group.at(-1) ?? "")) time += 0.35;
  }

  return chunks;
};

const chunkWords = (words, runs) => {
  const totalSpeech = runs.reduce((sum, [start, end]) => sum + (end - start), 0);
  const chunks = [];
  let wordIndex = 0;

  runs.forEach(([runStart, runEnd], runIndex) => {
    const remainingWords = words.length - wordIndex;
    const remainingRuns = runs.length - runIndex;
    const remainingSpeech = runs
      .slice(runIndex)
      .reduce((sum, [start, end]) => sum + (end - start), 0);

    // Quantas palavras cabem nesta pausa, proporcional ao tempo falado.
    const share = totalSpeech > 0 ? (runEnd - runStart) / remainingSpeech : 0;
    let count = Math.round(remainingWords * share);
    count = Math.min(Math.max(count, 1), remainingWords - (remainingRuns - 1));
    if (remainingRuns === 1) count = remainingWords;

    const group = words.slice(wordIndex, wordIndex + count);
    wordIndex += count;

    const pieces = Math.ceil(group.length / maxWords);
    const perPiece = Math.ceil(group.length / pieces);
    const weights = group.map(wordWeight);
    const totalWeight = weights.reduce((sum, value) => sum + value, 0) || group.length;

    for (let piece = 0; piece < pieces; piece += 1) {
      const from = piece * perPiece;
      const to = Math.min(from + perPiece, group.length);
      const before = weights.slice(0, from).reduce((sum, value) => sum + value, 0);
      const start =
        piece === 0
          ? runStart
          : runStart + ((runEnd - runStart) * before) / totalWeight;

      chunks.push({
        text: group.slice(from, to).join(" "),
        start: Math.round(start * 100) / 100,
      });
    }
  });

  return chunks;
};

const buildSection = async (levelDir, slug, section) => {
  const segments = [];

  for (const [index, sentence] of section.sentences.entries()) {
    const file = resolve(
      mediaRoot,
      levelDir,
      slug,
      section.id,
      `sentence-${index + 1}.mp3`,
    );
    const duration = await durationOf(file);
    if (!duration) {
      segments.push(estimateChunks(sentence.split(/\s+/).filter(Boolean)));
      continue;
    }

    const runs = await speechRuns(file, duration);
    const words = sentence.split(/\s+/).filter(Boolean);
    segments.push(chunkWords(words, runs));
  }

  return segments;
};

const findClosingBracket = (source, openIndex) => {
  let depth = 0;
  let quote = null;

  for (let index = openIndex; index < source.length; index += 1) {
    const char = source[index];

    if (quote) {
      if (char === "\\") index += 1;
      else if (char === quote) quote = null;
      continue;
    }

    if (char === '"' || char === "'" || char === "`") {
      quote = char;
    } else if (char === "[") {
      depth += 1;
    } else if (char === "]") {
      depth -= 1;
      if (depth === 0) return index;
    }
  }

  throw new Error(`Unclosed bracket at ${openIndex}`);
};

const formatSectionSegments = (sentences, baseIndent) => {
  const sentenceIndent = `${baseIndent}  `;
  const segmentIndent = `${baseIndent}    `;
  const lines = ["["];

  for (const sentence of sentences) {
    if (!sentence) continue;

    lines.push(`${sentenceIndent}[`);
    for (const item of sentence) {
      const fields = [
        `text: ${JSON.stringify(item.text)}`,
        item.phonetics ? `phonetics: ${JSON.stringify(item.phonetics)}` : null,
        `start: ${item.start}`,
      ].filter(Boolean);
      lines.push(`${segmentIndent}{ ${fields.join(", ")} },`);
    }
    lines.push(`${sentenceIndent}],`);
  }

  lines.push(`${baseIndent}]`);
  return lines.join("\n");
};

/** Mantém o que já foi ajustado à mão e preenche só o que falta. */
const mergeManual = (built, manual) => {
  if (!manual) return built;

  return built.map(({ id, segments }) => {
    const previous = manual[id];
    if (!Array.isArray(previous)) return { id, segments };

    return {
      id,
      segments: segments.map((segment, index) =>
        previous[index]?.length ? previous[index] : segment,
      ),
    };
  });
};

const levelDir = levelLabels[level] ?? level;
const files = (await readdir(resolve(dataDir, level)))
  .filter((file) => file.endsWith(".ts"))
  .filter((file) => !file.startsWith("blank") && !file.includes("segments"))
  .filter((file) => !onlyBook || file === `${onlyBook}.ts`)
  .sort();

for (const file of files) {
  const slug = file.replace(/\.ts$/, "");
  const filePath = resolve(dataDir, level, file);
  let source = await readFile(filePath, "utf8");
  const sections = await readBookSentences(filePath);
  const built = [];

  for (const section of sections) {
    built.push({ id: section.id, segments: await buildSection(levelDir, slug, section) });
  }

  const manual = args.includes("--force")
    ? null
    : Object.fromEntries(sections.map((section) => [section.id, section.segments]));
  const merged = mergeManual(built, manual);

  const replacements = [];
  for (const { id, segments } of merged) {
    const marker = `sentences: sentenceTracks("${id}", [`;
    const markerIndex = source.indexOf(marker);
    if (markerIndex === -1) continue;

    const openIndex = markerIndex + marker.length - 1;
    const closeIndex = findClosingBracket(source, openIndex);
    const lineStart = source.lastIndexOf("\n", markerIndex) + 1;
    const baseIndent =
      source.slice(lineStart, markerIndex).match(/[ \t]*$/)?.[0] ?? "";

    replacements.push({
      start: openIndex,
      end: closeIndex + 1,
      text: formatSectionSegments(segments, baseIndent),
    });
  }

  replacements.sort((left, right) => right.start - left.start);
  for (const replacement of replacements) {
    source =
      source.slice(0, replacement.start) +
      replacement.text +
      source.slice(replacement.end);
  }

  console.log(`\n# ${slug}`);
  if (write) {
    await writeFile(filePath, source);
    console.log(`  gravado: ${file}`);
  } else {
    console.log("  dry-run (use --write para gravar)");
  }

  for (const section of merged.slice(0, 2)) {
    console.log(`  ${section.id}: ${JSON.stringify(section.segments.slice(0, 2))}`);
  }
}
