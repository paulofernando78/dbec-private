import { readdir, readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";

import { inflectedForms } from "../shared/scramble/inflections.mjs";

// O léxico do Scramble vem do dicionário do curso: o jogo aceita a palavra da
// entrada e as flexões regulares dela, para não bloquear “played” ou “studies”.
// Rode este script depois de qualquer alteração em app/data/dictionary/.
const dictionaryDir = resolve("app/data/dictionary");
const targetPath = resolve("shared/scramble/lexicon-data.mjs");

const files = (await readdir(dictionaryDir)).filter((file) =>
  file.endsWith(".json"),
);

const entries = [];

for (const file of files) {
  const data = JSON.parse(await readFile(resolve(dictionaryDir, file), "utf8"));
  const groups = Array.isArray(data) ? data : [data];

  for (const group of groups) {
    for (const definition of group?.definitions ?? []) {
      const word = String(definition?.word ?? "").trim().toLowerCase();
      if (/^[a-z]{2,15}$/.test(word)) {
        entries.push({ word, partOfSpeech: definition?.partOfSpeech });
      }
    }
  }
}

const headwords = new Set(entries.map((entry) => entry.word));
const words = new Set(headwords);

for (const { word, partOfSpeech } of entries) {
  for (const form of inflectedForms(word, partOfSpeech, headwords)) {
    words.add(form);
  }
}

const sorted = [...words].sort();
const body = sorted.join("\n");
const output = `// Gerado por scripts/build-scramble-lexicon.mjs. Não editar à mão.
// Fonte: app/data/dictionary/*.json (palavra da entrada + flexões regulares).
// Rode \`npm run lexicon:scramble\` depois de alterar o dicionário.
export const SCRAMBLE_WORDS = \`
${body}
\`;
export const SCRAMBLE_WORD_COUNT = ${sorted.length};
`;

await writeFile(targetPath, output, "utf8");
console.log(
  `Scramble lexicon: ${sorted.length} words (${headwords.size} dictionary headwords) written to ${targetPath}.`,
);
