import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";

import {
  SCRABBLE_WORDS,
  SCRABBLE_WORD_COUNT,
} from "./lexicon-data.mjs";
import { createStandardLexicon, createStandardWordIndex } from "./standard-lexicon.mjs";

test("o léxico padrão carrega o inglês comum e o dicionário", () => {
  const lexicon = createStandardLexicon();

  // Inglês comum, mesmo quando não é entrada do dicionário do curso.
  assert.equal(lexicon.hasWord("soy"), true);
  assert.equal(lexicon.hasWord("soya"), true);
  // Palavras atuais que estão no dicionário do curso, fora da lista geral.
  assert.equal(lexicon.hasWord("selfie"), true);
  assert.equal(lexicon.hasWord("emoji"), true);
  assert.equal(lexicon.hasWord("qi"), true);
  // Palavras que existem no dicionário do curso.
  assert.equal(lexicon.hasWord("cat"), true);
  assert.equal(lexicon.hasWord("CAT"), true);
  assert.equal(lexicon.hasWord("avoid"), true);
  assert.equal(lexicon.hasWord("zzzz"), false);
  assert.equal(lexicon.hasWord("q"), false);
  assert.equal(createStandardLexicon(), lexicon);

  const index = createStandardWordIndex();
  assert.equal(index.hasPrefix("cat"), true);
  assert.equal(index.hasPrefix("zzzz"), false);

  const words = SCRABBLE_WORDS.trim().split("\n");
  assert.equal(words.length, SCRABBLE_WORD_COUNT);
  assert.equal(new Set(words).size, words.length);
  assert.equal(
    words.every((word) => /^[a-z]{2,15}$/.test(word)),
    true,
  );
  assert.equal(words.includes("cat"), true);
  assert.equal(
    index.wordsWithPrefix(words[0].slice(0, 3)).length > 0,
    true,
  );
});

test("o léxico inclui toda palavra do dicionário", () => {
  const directory = fileURLToPath(
    new URL("../../app/data/dictionary/", import.meta.url),
  );
  const words = new Set(SCRABBLE_WORDS.trim().split("\n"));

  for (const file of readdirSync(directory).filter((name) => name.endsWith(".json"))) {
    const data = JSON.parse(readFileSync(path.join(directory, file), "utf8"));

    for (const group of data) {
      for (const entry of group.definitions ?? []) {
        const word = String(entry.word ?? "").trim().toLowerCase();
        if (!/^[a-z]{2,15}$/.test(word)) continue;

        assert.equal(
          words.has(word),
          true,
          `${file}: ${word} ficou fora do léxico; rode npm run lexicon:scrabble`,
        );
      }
    }
  }
});
