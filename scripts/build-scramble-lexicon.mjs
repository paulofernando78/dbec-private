import { readdir, readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";

import { inflectedForms } from "../shared/scramble/inflections.mjs";
import { SCRAMBLE_EXTRAS } from "../shared/scramble/lexicon-extras.mjs";

// O léxico do Scramble cobre o inglês comum, não só o vocabulário do curso.
// A base é o ENABLE 2K (Enhanced North American Benchmark LExicon, domínio
// público), que já traz as flexões usuais de cada palavra. Somamos o dicionário
// do curso e a lista curada de palavras atuais (shared/scramble/lexicon-extras.mjs)
// para nenhuma palavra ensinada nas lições ficar de fora, e geramos as flexões
// apenas das entradas que o ENABLE 2K não conhece (palavras novas como
// “selfie”), evitando formas inventadas para o que o ENABLE 2K já cobre.
// Rode este script depois de qualquer alteração em app/data/dictionary/ ou em
// shared/scramble/lexicon-extras.mjs.
const WORD_PATTERN = /^[a-z]{2,15}$/;

const enablePath = resolve(
  "app/data/content/games/scramble/words/enable2k.txt",
);
const dictionaryDir = resolve("app/data/dictionary");
const targetPath = resolve("shared/scramble/lexicon-data.mjs");

const parseWords = (text) => {
  const words = new Set();

  for (const token of String(text ?? "").split(/\s+/)) {
    const word = token.trim().toLowerCase();
    if (WORD_PATTERN.test(word)) words.add(word);
  }

  return words;
};

const standardWords = parseWords(await readFile(enablePath, "utf8"));
const extras = parseWords(SCRAMBLE_EXTRAS.join(" "));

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
      if (WORD_PATTERN.test(word)) {
        entries.push({ word, partOfSpeech: definition?.partOfSpeech });
      }
    }
  }
}

const headwords = new Set(entries.map((entry) => entry.word));
const knownWords = new Set([...standardWords, ...extras]);
const words = new Set([...knownWords, ...headwords]);
let generatedCount = 0;

for (const { word, partOfSpeech } of entries) {
  // O ENABLE 2K (ou a lista de extras) já lista as flexões comuns (played,
  // studies, bigger). Gerar de novo só duplicaria a lista e produziria formas
  // como “accuseds”.
  if (knownWords.has(word)) continue;

  for (const form of inflectedForms(word, partOfSpeech, headwords)) {
    if (!words.has(form)) {
      words.add(form);
      generatedCount += 1;
    }
  }
}

const sorted = [...words].sort();
const body = sorted.join("\n");
const output = `// Gerado por scripts/build-scramble-lexicon.mjs. Não editar à mão.
// Fonte: ENABLE 2K (domínio público), shared/scramble/lexicon-extras.mjs
// e app/data/dictionary/*.json.
// Rode \`npm run lexicon:scramble\` depois de alterar o dicionário ou os extras.
export const SCRAMBLE_WORDS = \`
${body}
\`;
export const SCRAMBLE_WORD_COUNT = ${sorted.length};
`;

await writeFile(targetPath, output, "utf8");
console.log(
  `Scramble lexicon: ${sorted.length} words (${standardWords.size} from ENABLE 2K, ${extras.size} extras, ${headwords.size} dictionary headwords, ${generatedCount} generated forms) written to ${targetPath}.`,
);
