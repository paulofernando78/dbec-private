import { readdir, readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";

import { inflectedForms } from "../shared/scrabble/inflections.mjs";

// O léxico do Scrabble cobre o inglês comum, não só o vocabulário do curso.
// Todas as palavras vivem em app/data/dictionary/*.json: os grupos marcados com
// source "enable2k" guardam a lista pública ENABLE 2K (que já traz as flexões
// usuais) e os demais verbetes são o dicionário do curso. Geramos flexões apenas
// para verbetes que não estão na lista ENABLE 2K, evitando formas inventadas
// para o que a lista já cobre.
// Rode este script depois de qualquer alteração em app/data/dictionary/.
const WORD_PATTERN = /^[a-z]{2,15}$/;
const WORD_LIST_SOURCE = "enable2k";

const dictionaryDir = resolve("app/data/dictionary");
const targetPath = resolve("shared/scrabble/lexicon-data.mjs");

const files = (await readdir(dictionaryDir)).filter((file) =>
  file.endsWith(".json"),
);

const wordListWords = new Set();
const dictionaryHeadwords = new Set();
const inflectableEntries = [];

for (const file of files) {
  const data = JSON.parse(await readFile(resolve(dictionaryDir, file), "utf8"));
  const groups = Array.isArray(data) ? data : [data];

  for (const group of groups) {
    const isWordList = group?.source === WORD_LIST_SOURCE;

    for (const definition of group?.definitions ?? []) {
      const word = String(definition?.word ?? "").trim().toLowerCase();
      if (!WORD_PATTERN.test(word)) continue;

      if (isWordList) {
        wordListWords.add(word);
        continue;
      }

      dictionaryHeadwords.add(word);
      inflectableEntries.push({
        word,
        partOfSpeech: definition?.partOfSpeech,
        uncountable: definition?.uncountable,
      });
    }
  }
}

const words = new Set([...wordListWords, ...dictionaryHeadwords]);
let generatedCount = 0;

for (const { word, partOfSpeech, uncountable } of inflectableEntries) {
  // A lista ENABLE 2K já traz as flexões comuns (played, studies, bigger).
  // Gerar de novo só duplicaria a lista e produziria formas como “accuseds”.
  if (wordListWords.has(word)) continue;

  for (const form of inflectedForms(word, partOfSpeech, dictionaryHeadwords, {
    uncountable,
  })) {
    if (!words.has(form)) {
      words.add(form);
      generatedCount += 1;
    }
  }
}

const sorted = [...words].sort();
const body = sorted.join("\n");
const output = `// Gerado por scripts/build-scrabble-lexicon.mjs. Não editar à mão.
// Fonte: app/data/dictionary/*.json (inclui a lista pública ENABLE 2K).
// Rode \`npm run lexicon:scrabble\` depois de alterar o dicionário.
export const SCRABBLE_WORDS = \`
${body}
\`;
export const SCRABBLE_WORD_COUNT = ${sorted.length};
`;

await writeFile(targetPath, output, "utf8");
console.log(
  `Scrabble lexicon: ${sorted.length} words (${wordListWords.size} from ENABLE 2K, ${dictionaryHeadwords.size} other dictionary headwords, ${generatedCount} generated forms) written to ${targetPath}.`,
);
