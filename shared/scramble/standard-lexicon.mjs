import { SCRAMBLE_WORDS, SCRAMBLE_WORD_COUNT } from "./lexicon-data.mjs";
import { createWordIndex } from "./lexicon.mjs";

let cachedIndex = null;

// O léxico cobre o inglês comum (ENABLE 2K) e é completado pelo dicionário do
// curso, então o tabuleiro aceita tanto “cat” quanto “soy”. O arquivo
// lexicon-data.mjs é gerado por scripts/build-scramble-lexicon.mjs.
export const createStandardWordIndex = () => {
  if (!cachedIndex) {
    cachedIndex = createWordIndex(SCRAMBLE_WORDS);
  }

  return cachedIndex;
};

export const createStandardLexicon = () => createStandardWordIndex();

export { SCRAMBLE_WORD_COUNT };
