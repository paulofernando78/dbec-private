// Constantes do Scrabble. Ficam em shared/ porque a mesma engine roda no
// navegador (prévia da jogada) e no Durable Object (validação autoritativa).

export const SCRABBLE_SCHEMA_VERSION = 1;

export const BOARD_SIZE = 15;
export const CENTER_ROW = 7;
export const CENTER_COL = 7;

export const RACK_SIZE = 7;
export const BINGO_BONUS = 50;
export const DEFAULT_MAX_SCORELESS_TURNS = 6;

// Tempo de cada turno humano, definido pela dificuldade da sala. O Draw & Guess
// usa 30/45/60/90/120 por rodada; no Scrabble o turno também envolve procurar e
// posicionar uma palavra, então a dificuldade vira o ritmo da partida.
export const TURN_SECONDS_BY_LEVEL = Object.freeze({
  easy: 120,
  medium: 90,
  hard: 60,
});

export const turnSecondsForLevel = (level) =>
  TURN_SECONDS_BY_LEVEL[level] ?? TURN_SECONDS_BY_LEVEL.medium;

// Scrabble clássico aceita de 2 a 4 jogadores. O número de bots é escolhido
// pelo criador da sala e ocupa vagas dentro desse limite.
export const MIN_PLAYERS = 2;
export const MAX_PLAYERS = 4;

export const LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
export const BLANK = "?";

export const BONUS = Object.freeze({
  DOUBLE_LETTER: "DL",
  TRIPLE_LETTER: "TL",
  DOUBLE_WORD: "DW",
  TRIPLE_WORD: "TW",
});
