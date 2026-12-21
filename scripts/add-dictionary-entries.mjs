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
for (const group of JSON.parse(readFileSync(dictionaryPath, "utf8"))) {
  if (group.source === "enable2k") continue;
  for (const definition of group.definitions || []) {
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

// O arquivo tem um único grupo visível de definições (além da lista de
// palavras enable2k, que fica à parte): acrescentamos ao mesmo array em vez
// de criar outro grupo `{ "definitions": [...] }`.
const findMatching = (text, openIndex, open, close) => {
  let depth = 0;
  let inString = false;
  let escaped = false;

  for (let i = openIndex; i < text.length; i++) {
    const char = text[i];
    if (inString) {
      if (escaped) escaped = false;
      else if (char === "\\") escaped = true;
      else if (char === '"') inString = false;
      continue;
    }
    if (char === '"') {
      inString = true;
      continue;
    }
    if (char === open) depth += 1;
    else if (char === close) {
      depth -= 1;
      if (depth === 0) return i;
    }
  }
  throw new Error(`Bracket ${open} sem fechamento`);
};

const splitTopLevelGroups = (text) => {
  const open = text.indexOf("[");
  const close = findMatching(text, open, "[", "]");
  const body = text.slice(open + 1, close);
  const groups = [];
  let i = 0;

  while (i < body.length) {
    while (i < body.length && /[\s,]/.test(body[i])) i += 1;
    if (i >= body.length) break;
    if (body[i] !== "{") throw new Error(`Objeto inválido na raiz: ${body[i]}`);
    const end = findMatching(body, i, "{", "}");
    groups.push(body.slice(i, end + 1));
    i = end + 1;
  }

  return groups;
};

const serializeItems = (items) =>
  items.map((item) => `      ${serialize(item, 3)}`).join(",\n");

const current = readFileSync(dictionaryPath, "utf8");
const groups = splitTopLevelGroups(current);
const visibleIndex = groups.findIndex((raw) => JSON.parse(raw).source !== "enable2k");

let nextGroups;
if (visibleIndex === -1) {
  nextGroups = [
    `{\n    "definitions": [\n${serializeItems(accepted)}\n    ]\n  }`,
    ...groups,
  ];
} else {
  const raw = groups[visibleIndex];
  const keyIndex = raw.indexOf('"definitions"');
  if (keyIndex === -1) throw new Error("Grupo visível sem definitions");

  const arrayOpen = raw.indexOf("[", keyIndex);
  const arrayClose = findMatching(raw, arrayOpen, "[", "]");
  const hasDefinitions = JSON.parse(raw).definitions?.length > 0;
  const before = raw.slice(0, arrayClose).trimEnd();
  const after = raw.slice(arrayClose);
  const updated =
    before +
    (hasDefinitions ? ",\n" : "\n") +
    serializeItems(accepted) +
    "\n    " +
    after;

  nextGroups = groups.map((group, index) =>
    index === visibleIndex ? updated : group,
  );
}

const nextBody = `[\n${nextGroups.map((group) => `  ${group}`).join(",\n")}\n]\n`;

const previousCount = groups
  .map((group) => JSON.parse(group))
  .filter((group) => group.source !== "enable2k")
  .reduce((sum, group) => sum + (group.definitions?.length ?? 0), 0);
const nextCount = JSON.parse(nextBody)
  .filter((group) => group.source !== "enable2k")
  .reduce((sum, group) => sum + (group.definitions?.length ?? 0), 0);
if (nextCount !== previousCount + accepted.length) {
  throw new Error("Falha ao acrescentar definições");
}
writeFileSync(dictionaryPath, nextBody);
console.log(
  `${accepted.length} definições adicionadas a ${letter}.json` +
    (extraSenses ? ` (${extraSenses} como novo sentido de palavra existente)` : ""),
);
