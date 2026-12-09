import assert from "node:assert/strict";
import { test } from "node:test";

import {
  SCRAMBLE_WORDS,
  SCRAMBLE_WORD_COUNT,
} from "./lexicon-data.mjs";
import { createStandardLexicon, createStandardWordIndex } from "./standard-lexicon.mjs";

test("o léxico padrão carrega a lista ENABLE filtrada", () => {
  const lexicon = createStandardLexicon();

  assert.equal(SCRAMBLE_WORD_COUNT, 169266);
  assert.equal(lexicon.hasWord("cat"), true);
  assert.equal(lexicon.hasWord("CAT"), true);
  assert.equal(lexicon.hasWord("hello"), true);
  assert.equal(lexicon.hasWord("zzzz"), false);
  assert.equal(lexicon.hasWord("q"), false);
  assert.equal(createStandardLexicon(), lexicon);

  const index = createStandardWordIndex();
  assert.equal(index.hasPrefix("scram"), true);
  assert.equal(index.hasPrefix("zzzz"), false);
  assert.equal(index.wordsWithPrefix("scram").length > 0, true);

  const words = SCRAMBLE_WORDS.trim().split("\n");
  assert.equal(words.length, SCRAMBLE_WORD_COUNT);
  assert.equal(new Set(words).size, words.length);
  assert.equal(
    words.every((word) => /^[a-z]{2,15}$/.test(word)),
    true,
  );
  assert.equal(words.includes("cat"), true);
});
