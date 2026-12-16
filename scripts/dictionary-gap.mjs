#!/usr/bin/env node
// Recalcula quantas palavras de uma lista Oxford ainda faltam no dicionário.
// Uso: node scripts/dictionary-gap.mjs [--check] [--list lista.txt] [--out faltantes.txt]
//
// Por padrão compara a lista-fonte do Oxford 5000 com o dicionário
// (considerando formas americanas equivalentes às britânicas da lista) e
// imprime o recorte por letra. Com --out grava os faltantes em arquivo; sem
// isso a lista de faltantes vive em docs/dictionary-gap/oxford-5000-missing.txt.

import { readFileSync, readdirSync, writeFileSync } from "node:fs";

const args = process.argv.slice(2);
const getArg = (name) => {
  const index = args.indexOf(`--${name}`);
  return index === -1 ? undefined : args[index + 1];
};

const dictionaryDir = "app/data/dictionary";
const sourcePath =
  getArg("list") ?? "docs/dictionary-gap/oxford-5000-source.txt";
const gapPath = getArg("out") ?? "docs/dictionary-gap/oxford-5000-missing.txt";
const checkOnly = args.includes("--check");

const normalize = (word) =>
  word
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();

const key = (word) => normalize(word).replace(/\s[12]$/, "").replace(/ /g, "");

// Grafias britânicas da lista precisam casar com a entrada americana.
const explicitVariants = {
  cheque: "check",
  grey: "gray",
  kerb: "curb",
  tyre: "tire",
  plough: "plow",
  storey: "story",
  gaol: "jail",
  moustache: "mustache",
  pyjamas: "pajamas",
  aluminium: "aluminum",
  programme: "program",
  judgement: "judgment",
  acknowledgement: "acknowledgment",
  ageing: "aging",
};

const americanVariants = (word) => {
  const variants = new Set();
  const add = (value) => variants.add(key(value));

  add(word);
  add(word.replace(/our/g, "or"));
  add(word.replace(/re\b/g, "er"));
  add(word.replace(/ise\b/g, "ize"));
  add(word.replace(/isation\b/g, "ization"));
  add(word.replace(/yse\b/g, "yze"));
  add(word.replace(/ce\b/g, "se"));
  add(word.replace(/ogue\b/g, "og"));
  add(word.replace(/amme\b/g, "am"));
  add(word.replace(/ll(?=(ing|ed|er|ers)\b)/g, "l"));
  add(word.replace(/ae/g, "e").replace(/oe/g, "e"));
  const explicit = explicitVariants[normalize(word)];
  if (explicit) add(explicit);
  return variants;
};

const covered = new Set();
for (const file of readdirSync(dictionaryDir).filter((name) => name.endsWith(".json"))) {
  const entries = JSON.parse(readFileSync(`${dictionaryDir}/${file}`, "utf8"));
  for (const entry of entries) {
    if (entry?.source === "enable2k") continue;
    for (const definition of entry.definitions || []) {
      if (!definition.word) continue;
      covered.add(key(definition.word));
      covered.add(normalize(definition.word));
    }
  }
}

const pending = readFileSync(sourcePath, "utf8").split("\n").map((line) => line.trim()).filter(Boolean);
// "frighten away/off" vale por "frighten away" e "frighten off".
const slashVariants = (word) => {
  const match = word.match(/^(.*\S)\/(\S+)$/);
  if (!match) return [word];
  const left = match[1];
  const head = left.split(" ").slice(0, -1).join(" ");
  return [left, head ? `${head} ${match[2]}` : match[2]];
};

const isCovered = (word) =>
  slashVariants(word).some((variant) =>
    [...americanVariants(variant)].some((candidate) => covered.has(candidate)),
  );
const remaining = pending.filter((word) => !isCovered(word));

const byLetter = new Map();
for (const word of remaining) {
  const letter = word[0].toLowerCase();
  byLetter.set(letter, (byLetter.get(letter) || 0) + 1);
}

console.log(`faltando: ${remaining.length} de ${pending.length}`);
console.log(
  [...byLetter.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([letter, count]) => `${letter}:${count}`)
    .join(" "),
);

if (!checkOnly) {
  writeFileSync(gapPath, `${remaining.join("\n")}\n`);
  console.log(`lista atualizada em ${gapPath}`);
}
