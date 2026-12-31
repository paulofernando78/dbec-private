#!/usr/bin/env node
// Audita os dados do dicionário: campos obrigatórios, exemplos traduzidos,
// transcrições fonéticas de palavras simples, imagens e duplicatas.
// Uso: npm run audit:dictionary

import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const dictionaryDir = path.join(root, "app/data/dictionary");
const imagesDir = path.join(root, "local-media/images/dictionary");

const normalize = (value) => String(value ?? "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
const isSingleWord = (word) => /^[a-z][a-z'’-]*$/i.test(String(word).trim());

const files = fs.readdirSync(dictionaryDir).filter((file) => file.endsWith(".json"));
const entries = [];
let wordListEntries = 0;
for (const file of files) {
  const data = JSON.parse(fs.readFileSync(path.join(dictionaryDir, file), "utf8"));
  const groups = Array.isArray(data) ? data : [];
  for (const group of groups) {
    if (group?.source === "enable2k") {
      wordListEntries += group.definitions?.length ?? 0;
      continue;
    }
    for (const definition of group.definitions ?? []) {
      entries.push({ ...definition, file });
    }
  }
}

const errors = [];
const warnings = [];

for (const entry of entries) {
  const label = `${entry.file}:${entry.word}`;

  if (!entry.word?.trim()) errors.push(`${label}: word vazio`);
  if (!entry.partOfSpeech?.trim()) errors.push(`${label}: partOfSpeech ausente`);
  const senses = Array.isArray(entry.senses) ? entry.senses : [];
  if (!entry.enDefinition?.trim() && senses.length === 0) {
    errors.push(`${label}: enDefinition ausente`);
  }
  if (!entry.ptDefinition?.trim() && senses.length === 0) {
    errors.push(`${label}: ptDefinition ausente`);
  }

  if (entry.word !== entry.word?.trim()) errors.push(`${label}: word com espaço nas pontas`);

  const notesText = (entry.notes ?? [])
    .map((note) => `${note?.enNote ?? ""} ${note?.ptNote ?? ""}`)
    .join(" ");
  if (
    /noun/i.test(entry.partOfSpeech ?? "") &&
    /uncountable|incont[áa]vel/i.test(notesText) &&
    typeof entry.uncountable !== "boolean"
  ) {
    errors.push(
      `${label}: a nota fala em incontável, então declare "uncountable": true (incontável) ou false (tem plural)`,
    );
  }
  if (
    entry.uncountable !== undefined &&
    typeof entry.uncountable !== "boolean"
  ) {
    errors.push(`${label}: uncountable precisa ser true ou false`);
  }
  if (entry.uncountable === true && !/noun/i.test(entry.partOfSpeech ?? "")) {
    errors.push(`${label}: uncountable só se aplica a substantivos`);
  }
  if (
    /verb/i.test(entry.partOfSpeech ?? "") &&
    /\bstative\b|not (?:normally |usually )?(?:used )?in (?:the )?(?:progressive|continuous)|não (?:se )?(?:usa|deve usar).*(?:ger[úu]ndio|progressivo)/i.test(
      notesText,
    ) &&
    typeof entry.stative !== "boolean"
  ) {
    errors.push(
      `${label}: a nota fala em verbo estativo/progressive, então declare "stative": true (estativo) ou false (admite progressive)`,
    );
  }
  if (entry.stative !== undefined && typeof entry.stative !== "boolean") {
    errors.push(`${label}: stative precisa ser true ou false`);
  }
  if (entry.stative === true && !/verb/i.test(entry.partOfSpeech ?? "")) {
    errors.push(`${label}: stative só se aplica a verbos`);
  }

  for (const example of entry.examples ?? []) {
    if (!example.enExample?.trim()) errors.push(`${label}: exemplo sem enExample`);
    if (!example.ptExample?.trim()) errors.push(`${label}: exemplo sem ptExample`);
  }

  for (const [senseIndex, sense] of senses.entries()) {
    const senseLabel = `${label}: sentido ${senseIndex + 1}`;
    if (!sense.enDefinition?.trim()) {
      errors.push(`${senseLabel} sem enDefinition`);
    }
    if (!sense.ptDefinition?.trim()) {
      errors.push(`${senseLabel} sem ptDefinition`);
    }
    const senseExamples = sense.examples ?? [];
    if (senseExamples.length < 1 || senseExamples.length > 2) {
      errors.push(`${senseLabel} precisa de 1 ou 2 exemplos`);
    }
    for (const example of senseExamples) {
      if (!example.enExample?.trim()) {
        errors.push(`${senseLabel}: exemplo sem enExample`);
      }
      if (!example.ptExample?.trim()) {
        errors.push(`${senseLabel}: exemplo sem ptExample`);
      }
    }
  }

  if (isSingleWord(entry.word) && !entry.phonetics?.trim()) {
    errors.push(`${label}: palavra simples sem phonetics`);
  }
  if (entry.phonetics && !entry.phonetics.trim().startsWith("/")) {
    errors.push(`${label}: phonetics fora do padrão /.../: ${entry.phonetics}`);
  }

  // `imgs` aceita uma imagem única (`{ src, alt }`) ou uma lista delas.
  // O `seeAlso` em objeto pode ter a própria galeria em `seeAlso.imgs`.
  const toImageList = (value) =>
    Array.isArray(value) ? value : value ? [value] : [];
  const seeAlsoImages =
    entry.seeAlso &&
    typeof entry.seeAlso === "object" &&
    !Array.isArray(entry.seeAlso)
      ? toImageList(entry.seeAlso.imgs)
      : [];
  const images = [
    ...toImageList(entry.imgs),
    ...seeAlsoImages,
  ];
  for (const image of images) {
    if (!image.src?.trim()) continue;
    if (!image.alt?.trim()) errors.push(`${label}: imagem sem alt`);
    const src = image.src.split("?")[0];
    if (!src.endsWith(".avif")) errors.push(`${label}: imagem fora do padrão AVIF: ${src}`);
    const letter = normalize(src)[0] || "a";
    if (!fs.existsSync(path.join(imagesDir, letter, src))) {
      errors.push(`${label}: imagem não encontrada em local-media: ${src}`);
    }
  }
}

const byWord = new Map();
for (const entry of entries) {
  const key = normalize(entry.word);
  if (!byWord.has(key)) byWord.set(key, []);
  byWord.get(key).push(entry);
}
for (const [word, group] of byWord) {
  if (group.length < 2) continue;
  const meanings = new Set(group.map((entry) => normalize(entry.enDefinition)));
  if (meanings.size === 1) {
    warnings.push(`${word}: ${group.length} entradas com o mesmo significado (${group.map((entry) => entry.file).join(", ")})`);
  }
}

console.log(`Dictionary audit: ${entries.length} entries in ${files.length} files (${wordListEntries} word-list entries skipped)`);
for (const warning of warnings) console.warn(`warning: ${warning}`);
for (const error of errors) console.error(`error: ${error}`);

if (errors.length) {
  console.error(`\n${errors.length} error(s), ${warnings.length} warning(s)`);
  process.exitCode = 1;
} else {
  console.log(`\nNo blocking issues (${warnings.length} warning(s))`);
}
