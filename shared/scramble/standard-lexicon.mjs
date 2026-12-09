import { SCRAMBLE_WORDS, SCRAMBLE_WORD_COUNT } from "./lexicon-data.mjs";
import { createWordIndex } from "./lexicon.mjs";

let cachedIndex = null;

// O arquivo de palavras é grande; ele é importado separadamente da engine e
// fica em cache depois da primeira montagem.
export const createStandardWordIndex = () => {
  if (!cachedIndex) {
    cachedIndex = createWordIndex(SCRAMBLE_WORDS);
  }

  return cachedIndex;
};

export const createStandardLexicon = () => createStandardWordIndex();

export { SCRAMBLE_WORD_COUNT };
