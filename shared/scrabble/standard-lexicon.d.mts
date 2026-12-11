export interface StandardLexicon {
  hasWord(word: string): boolean;
}

export interface StandardWordIndex extends StandardLexicon {
  hasPrefix(prefix: string): boolean;
  wordsWithPrefix(prefix: string): string[];
  readonly words: string[];
}

export function createStandardWordIndex(): StandardWordIndex;
export function createStandardLexicon(): StandardWordIndex;
export const SCRABBLE_WORD_COUNT: number;
