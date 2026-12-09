import { BLANK, LETTERS } from "./constants.mjs";

// Distribuição e valores do Scrabble inglês. A soma é 100 peças e 187 pontos;
// os testes travam esses totais para evitar erro de digitação.
export const TILE_DISTRIBUTION = Object.freeze({
  A: 9,
  B: 2,
  C: 2,
  D: 4,
  E: 12,
  F: 2,
  G: 3,
  H: 2,
  I: 9,
  J: 1,
  K: 1,
  L: 4,
  M: 2,
  N: 6,
  O: 8,
  P: 2,
  Q: 1,
  R: 6,
  S: 4,
  T: 6,
  U: 4,
  V: 2,
  W: 2,
  X: 1,
  Y: 2,
  Z: 1,
  [BLANK]: 2,
});

export const TILE_VALUES = Object.freeze({
  A: 1,
  B: 3,
  C: 3,
  D: 2,
  E: 1,
  F: 4,
  G: 2,
  H: 4,
  I: 1,
  J: 8,
  K: 5,
  L: 1,
  M: 3,
  N: 1,
  O: 1,
  P: 3,
  Q: 10,
  R: 1,
  S: 1,
  T: 1,
  U: 1,
  V: 4,
  W: 4,
  X: 8,
  Y: 4,
  Z: 10,
  [BLANK]: 0,
});

export const TILE_TOTAL = Object.values(TILE_DISTRIBUTION).reduce(
  (total, count) => total + count,
  0,
);

export const TILE_POINTS_TOTAL = Object.entries(TILE_VALUES).reduce(
  (total, [letter, value]) => total + value * TILE_DISTRIBUTION[letter],
  0,
);

const TILE_LETTERS = Object.freeze([...LETTERS, BLANK]);

export const isValidLetter = (letter) =>
  typeof letter === "string" && /^[A-Z]$/.test(letter);

export const normalizeLetter = (letter) =>
  String(letter ?? "")
    .trim()
    .toUpperCase();

export const createTileBag = () => {
  const bag = [];

  for (const letter of TILE_LETTERS) {
    const isBlank = letter === BLANK;
    const count = TILE_DISTRIBUTION[letter];

    for (let index = 1; index <= count; index += 1) {
      bag.push(
        Object.freeze({
          id: `tile-${isBlank ? "blank" : letter}-${index}`,
          letter: isBlank ? null : letter,
          value: TILE_VALUES[letter],
          isBlank,
        }),
      );
    }
  }

  return bag;
};

// Converte uma peça do saco/rack na peça já posicionada. O curinga precisa
// receber uma letra neste momento; a letra fica fixa até o fim da partida.
export const toPlacedTile = (tile, letter = tile?.letter) => {
  if (
    !tile ||
    typeof tile.id !== "string" ||
    typeof tile.value !== "number" ||
    typeof tile.isBlank !== "boolean"
  ) {
    throw new TypeError("Scramble: peça inválida.");
  }

  const normalizedLetter = normalizeLetter(letter);
  if (!isValidLetter(normalizedLetter)) {
    throw new Error("Scramble: escolha uma letra para o curinga.");
  }

  if (!tile.isBlank && normalizedLetter !== tile.letter) {
    throw new Error("Scramble: a letra não corresponde à peça.");
  }

  return Object.freeze({
    id: tile.id,
    letter: normalizedLetter,
    value: tile.value,
    isBlank: tile.isBlank,
  });
};

export const toRackTile = (tile) =>
  Object.freeze({
    id: tile.id,
    letter: tile.isBlank ? null : tile.letter,
    value: tile.value,
    isBlank: tile.isBlank,
  });

