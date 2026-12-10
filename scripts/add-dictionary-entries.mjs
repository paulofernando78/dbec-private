#!/usr/bin/env node
// Acrescenta definições novas a um arquivo de letra do dicionário.
// Uso: node scripts/add-dictionary-entries.mjs --letter a --file payload.json
//
// O payload é um array de definições (formato DictionaryDefinition). O script
// valida o mínimo, recusa a mesma definição duas vezes (mas aceita outro
// sentido para uma palavra que já existe) e grava como um novo grupo no fim do
// arquivo, sem reformatar o conteúdo existente.

import { readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const args = process.argv.slice(2);
const getArg = (name) => {
  const index = args.indexOf(`--${name}`);
  return index === -1 ? undefined : args[index + 1];
};

const letter = (getArg("letter") || "").toLowerCase();
const filePath = getArg("file");
const dryRun = args.includes("--dry-run");

if (!/^[a-z]$/.test(letter) || !filePath) {
  console.error("Uso: node scripts/add-dictionary-entries.mjs --letter a --file payload.json");
  process.exit(1);
}

const dictionaryPath = resolve(`app/data/dictionary/${letter}.json`);
const payload = JSON.parse(readFileSync(resolve(filePath), "utf8"));

const normalize = (word) =>
  word
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();

const existing = new Map();
for (const entry of JSON.parse(readFileSync(dictionaryPath, "utf8"))) {
  for (const definition of entry.definitions || []) {
    if (!definition.word) continue;
    const key = normalize(definition.word);
    if (!existing.has(key)) existing.set(key, new Set());
    existing.get(key).add(normalize(definition.enDefinition || ""));
  }
}

const errors = [];
const accepted = [];
const seen = new Set();
let extraSenses = 0;

for (const definition of payload) {
  const word = definition.word;
  if (!word) {
    errors.push("definição sem 'word'");
    continue;
  }
  if (!definition.enDefinition) errors.push(`${word}: falta enDefinition`);
  if (!definition.ptDefinition) errors.push(`${word}: falta ptDefinition`);
  if (!Array.isArray(definition.examples) || definition.examples.length === 0) {
    errors.push(`${word}: falta pelo menos um exemplo`);
  }
  if (!word.toLowerCase().startsWith(letter)) {
    errors.push(`${word}: não começa com "${letter}"`);
  }

  const key = normalize(word);
  const senseKey = `${key}|${normalize(definition.enDefinition || "")}`;

  if (existing.get(key)?.has(normalize(definition.enDefinition || ""))) {
    errors.push(`${word}: já existe com esta definição`);
  }
  if (seen.has(senseKey)) errors.push(`${word}: definição repetida no payload`);
  seen.add(senseKey);
  if (existing.has(key)) extraSenses += 1;
  accepted.push(definition);
}

if (errors.length > 0) {
  console.error("Nada foi gravado. Problemas encontrados:");
  for (const error of errors) console.error(` - ${error}`);
  process.exit(1);
}

if (dryRun) {
  console.log(`${accepted.length} definições válidas (dry-run, nada gravado)`);
  process.exit(0);
}

// Serializa mantendo arrays curtos de strings na mesma linha, no estilo atual.
const serialize = (value, indent = 0) => {
  const pad = "  ".repeat(indent);
  const inner = "  ".repeat(indent + 1);

  if (Array.isArray(value)) {
    if (value.length === 0) return "[]";
    const inline = `[${value.map((item) => JSON.stringify(item)).join(", ")}]`;
    if (value.every((item) => typeof item === "string") && inline.length <= 70) {
      return inline;
    }
    const items = value.map((item) => inner + serialize(item, indent + 1));
    return `[\n${items.join(",\n")}\n${pad}]`;
  }

  if (value && typeof value === "object") {
    const entries = Object.entries(value).filter(([, v]) => v !== undefined);
    if (entries.length === 0) return "{}";
    const body = entries
      .map(([key, v]) => `${inner}${JSON.stringify(key)}: ${serialize(v, indent + 1)}`)
      .join(",\n");
    return `{\n${body}\n${pad}}`;
  }

  return JSON.stringify(value);
};

const current = readFileSync(dictionaryPath, "utf8");
const closingIndex = current.lastIndexOf("]");
if (closingIndex === -1) throw new Error(`${dictionaryPath} não termina com ]`);

const body = current.slice(0, closingIndex).trimEnd();
const separator = body.endsWith("[") ? "\n" : ",\n";
const nextBody = body + separator + serialize({ definitions: accepted }, 1) + "\n]\n";

JSON.parse(nextBody);
writeFileSync(dictionaryPath, nextBody);
console.log(
  `${accepted.length} definições adicionadas a ${letter}.json` +
    (extraSenses ? ` (${extraSenses} como novo sentido de palavra existente)` : ""),
);
