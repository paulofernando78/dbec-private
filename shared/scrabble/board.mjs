import {
  BLANK,
  BOARD_SIZE,
  BONUS,
  CENTER_COL,
  CENTER_ROW,
} from "./constants.mjs";

// Layout clássico do tabuleiro 15x15. ".." é uma casa sem bônus; o centro é
// uma casa de palavra dupla.
const BONUS_ROWS = [
  "TW .. .. DL .. .. .. TW .. .. .. DL .. .. TW",
  ".. DW .. .. .. TL .. .. .. TL .. .. .. DW ..",
  ".. .. DW .. .. .. DL .. DL .. .. .. DW .. ..",
  "DL .. .. DW .. .. .. DL .. .. .. DW .. .. DL",
  ".. .. .. .. DW .. .. .. .. .. DW .. .. .. ..",
  ".. TL .. .. .. TL .. .. .. TL .. .. .. TL ..",
  ".. .. DL .. .. .. DL .. DL .. .. .. DL .. ..",
  "TW .. .. DL .. .. .. DW .. .. .. DL .. .. TW",
  ".. .. DL .. .. .. DL .. DL .. .. .. DL .. ..",
  ".. TL .. .. .. TL .. .. .. TL .. .. .. TL ..",
  ".. .. .. .. DW .. .. .. .. .. DW .. .. .. ..",
  "DL .. .. DW .. .. .. DL .. .. .. DW .. .. DL",
  ".. .. DW .. .. .. DL .. DL .. .. .. DW .. ..",
  ".. DW .. .. .. TL .. .. .. TL .. .. .. DW ..",
  "TW .. .. DL .. .. .. TW .. .. .. DL .. .. TW",
];

const parseBonusRows = (rows) => {
  if (rows.length !== BOARD_SIZE) {
    throw new Error(`Scrabble: o tabuleiro precisa ter ${BOARD_SIZE} linhas.`);
  }

  return rows.map((row) => {
    const bonuses = row.split(" ").map((token) => (token === ".." ? null : token));

    if (bonuses.length !== BOARD_SIZE) {
      throw new Error(
        `Scrabble: cada linha do tabuleiro precisa ter ${BOARD_SIZE} casas.`,
      );
    }

    for (const bonus of bonuses) {
      if (bonus !== null && !Object.values(BONUS).includes(bonus)) {
        throw new Error(`Scrabble: bônus desconhecido: ${bonus}.`);
      }
    }

    return Object.freeze(bonuses);
  });
};

export const BONUS_LAYOUT = Object.freeze(parseBonusRows(BONUS_ROWS));

export const CENTER = Object.freeze({
  row: CENTER_ROW,
  col: CENTER_COL,
});

const countBonuses = () => {
  const counts = {
    [BONUS.DOUBLE_LETTER]: 0,
    [BONUS.TRIPLE_LETTER]: 0,
    [BONUS.DOUBLE_WORD]: 0,
    [BONUS.TRIPLE_WORD]: 0,
  };

  for (const row of BONUS_LAYOUT) {
    for (const bonus of row) {
      if (bonus) counts[bonus] += 1;
    }
  }

  return Object.freeze(counts);
};

export const BONUS_COUNTS = countBonuses();

export const isInsideBoard = (row, col) =>
  Number.isInteger(row) &&
  Number.isInteger(col) &&
  row >= 0 &&
  row < BOARD_SIZE &&
  col >= 0 &&
  col < BOARD_SIZE;

export const isBoardShapeValid = (board) =>
  Array.isArray(board) &&
  board.length === BOARD_SIZE &&
  board.every(
    (row) => Array.isArray(row) && row.length === BOARD_SIZE,
  );

export const isBoardEmpty = (board) =>
  isBoardShapeValid(board) &&
  board.every((row) => row.every((cell) => cell === null));

export const cloneBoard = (board) => board.map((row) => [...row]);

export const cellKey = (row, col) => `${row}:${col}`;

export const isCenter = (row, col) =>
  row === CENTER_ROW && col === CENTER_COL;

export const getBonus = (row, col) =>
  isInsideBoard(row, col) ? BONUS_LAYOUT[row][col] ?? null : null;

export const createEmptyBoard = () =>
  Array.from({ length: BOARD_SIZE }, () => Array(BOARD_SIZE).fill(null));
