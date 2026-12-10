import { SCRAMBLE_WORDS, SCRAMBLE_WORD_COUNT } from "./lexicon-data.mjs";
import { createWordIndex } from "./lexicon.mjs";

let cachedIndex = null;

// A lista é gerada a partir de app/data/dictionary/, então o tabuleiro só
// aceita palavras que o aluno encontra na página do dicionário.
export const createStandardWordIndex = () => {
  if (!cachedIndex) {
    cachedIndex = createWordIndex(SCRAMBLE_WORDS);
  }

  return cachedIndex;
};

export const createStandardLexicon = () => createStandardWordIndex();

export { SCRAMBLE_WORD_COUNT };
