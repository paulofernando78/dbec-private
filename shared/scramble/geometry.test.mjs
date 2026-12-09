import assert from "node:assert/strict";
import { test } from "node:test";

import {
  SCRAMBLE_ERROR,
  cloneBoard,
  createEmptyBoard,
  createTileBag,
  isBoardEmpty,
  isBoardShapeValid,
  toPlacedTile,
  toRackTile,
  validateGeometry,
} from "./index.mjs";

let nextTileId = 0;

const placed = (letter) => {
  nextTileId += 1;
  return Object.freeze({
    id: `test-tile-${nextTileId}`,
    letter,
    value: 1,
    isBlank: false,
  });
};

const at = (row, col, letter) => ({
  row,
  col,
  tile: placed(letter),
});

const expectError = (result, code) => {
  assert.equal(result.ok, false);
  assert.equal(result.code, code);
  assert.equal(typeof result.message, "string");
  assert.notEqual(result.message.length, 0);
};

test("a geometria recusa tabuleiro e rascunho inválidos", () => {
  expectError(
    validateGeometry({ board: [], placements: [] }),
    SCRAMBLE_ERROR.INVALID_BOARD,
  );
  expectError(
    validateGeometry({ board: createEmptyBoard(), placements: [] }),
    SCRAMBLE_ERROR.EMPTY_DRAFT,
  );
  expectError(
    validateGeometry({
      board: createEmptyBoard(),
      placements: [{ row: 7, col: 7, tile: null }],
    }),
    SCRAMBLE_ERROR.INVALID_PLACEMENT,
  );
});

test("a geometria recusa limites, ocupação e repetições", () => {
  expectError(
    validateGeometry({
      board: createEmptyBoard(),
      placements: [at(-1, 0, "A")],
    }),
    SCRAMBLE_ERROR.OUT_OF_BOUNDS,
  );

  const occupiedBoard = createEmptyBoard();
  occupiedBoard[7][7] = placed("A");
  expectError(
    validateGeometry({
      board: occupiedBoard,
      placements: [at(7, 7, "B")],
    }),
    SCRAMBLE_ERROR.OCCUPIED_CELL,
  );

  expectError(
    validateGeometry({
      board: createEmptyBoard(),
      placements: [at(7, 7, "A"), at(7, 7, "B")],
    }),
    SCRAMBLE_ERROR.DUPLICATE_COORDINATE,
  );

  const duplicatedTile = placed("A");
  expectError(
    validateGeometry({
      board: createEmptyBoard(),
      placements: [
        { row: 7, col: 7, tile: duplicatedTile },
        { row: 7, col: 8, tile: duplicatedTile },
      ],
    }),
    SCRAMBLE_ERROR.DUPLICATE_TILE,
  );
});

test("a geometria exige uma única linha ou coluna", () => {
  expectError(
    validateGeometry({
      board: createEmptyBoard(),
      placements: [at(7, 7, "A"), at(8, 8, "B")],
    }),
    SCRAMBLE_ERROR.NOT_IN_LINE,
  );
});

test("a geometria recusa buracos entre as peças novas", () => {
  expectError(
    validateGeometry({
      board: createEmptyBoard(),
      placements: [at(7, 7, "A"), at(7, 9, "B")],
    }),
    SCRAMBLE_ERROR.GAP_IN_WORD,
  );
});

test("a primeira jogada precisa de duas peças e do centro", () => {
  expectError(
    validateGeometry({
      board: createEmptyBoard(),
      placements: [at(7, 7, "A")],
    }),
    SCRAMBLE_ERROR.FIRST_MOVE_TOO_SHORT,
  );

  expectError(
    validateGeometry({
      board: createEmptyBoard(),
      placements: [at(0, 0, "A"), at(0, 1, "B")],
    }),
    SCRAMBLE_ERROR.FIRST_MOVE_MUST_COVER_CENTER,
  );
});

test("a primeira jogada horizontal válida devolve o eixo e os extremos", () => {
  const result = validateGeometry({
    board: createEmptyBoard(),
    placements: [
      at(7, 7, "L"),
      at(7, 5, "H"),
      at(7, 9, "O"),
      at(7, 6, "E"),
      at(7, 8, "L"),
    ],
  });

  assert.equal(result.ok, true);
  assert.equal(result.axis, "across");
  assert.deepEqual(result.start, { row: 7, col: 5 });
  assert.deepEqual(result.end, { row: 7, col: 9 });
});

test("a primeira jogada vertical válida cobre o centro", () => {
  const result = validateGeometry({
    board: createEmptyBoard(),
    placements: [
      at(5, 7, "H"),
      at(6, 7, "E"),
      at(7, 7, "L"),
      at(8, 7, "L"),
      at(9, 7, "O"),
    ],
  });

  assert.equal(result.ok, true);
  assert.equal(result.axis, "down");
  assert.deepEqual(result.start, { row: 5, col: 7 });
  assert.deepEqual(result.end, { row: 9, col: 7 });
});

test("uma peça só é válida se estiver conectada a peças existentes", () => {
  const board = createEmptyBoard();
  board[7][7] = placed("A");

  const connected = validateGeometry({
    board,
    placements: [at(7, 8, "B")],
  });
  assert.equal(connected.ok, true);
  assert.equal(connected.axis, null);
  assert.deepEqual(connected.start, { row: 7, col: 8 });
  assert.deepEqual(connected.end, { row: 7, col: 8 });

  expectError(
    validateGeometry({
      board,
      placements: [at(0, 0, "B")],
    }),
    SCRAMBLE_ERROR.NOT_CONNECTED,
  );
});

test("peças existentes podem preencher o meio da palavra", () => {
  const board = createEmptyBoard();
  board[7][7] = placed("A");

  const result = validateGeometry({
    board,
    placements: [at(7, 6, "C"), at(7, 8, "T")],
  });

  assert.equal(result.ok, true);
  assert.equal(result.axis, "across");
  assert.deepEqual(result.start, { row: 7, col: 6 });
  assert.deepEqual(result.end, { row: 7, col: 8 });
});

test("um buraco real continua inválido mesmo com peças existentes", () => {
  const board = createEmptyBoard();
  board[7][7] = placed("A");

  expectError(
    validateGeometry({
      board,
      placements: [at(7, 8, "C"), at(7, 10, "T")],
    }),
    SCRAMBLE_ERROR.GAP_IN_WORD,
  );
});

test("a geometria não muta o tabuleiro nem as posições", () => {
  const board = createEmptyBoard();
  board[7][7] = placed("A");
  const placements = [at(7, 6, "C"), at(7, 8, "T")];
  const boardBefore = cloneBoard(board);
  const placementsBefore = placements.map((placement) => ({
    ...placement,
    tile: { ...placement.tile },
  }));

  validateGeometry({ board, placements });

  assert.deepEqual(board, boardBefore);
  assert.deepEqual(placements, placementsBefore);
});

test("helpers de tabuleiro e de peças posicionadas", () => {
  const board = createEmptyBoard();
  assert.equal(isBoardShapeValid(board), true);
  assert.equal(isBoardEmpty(board), true);
  assert.equal(isBoardShapeValid([]), false);
  assert.equal(isBoardShapeValid([[null]]), false);

  const clone = cloneBoard(board);
  clone[0][0] = placed("A");
  assert.equal(board[0][0], null);
  assert.equal(isBoardEmpty(board), true);
  assert.equal(isBoardEmpty(clone), false);

  const bag = createTileBag();
  const letterTile = bag.find((tile) => !tile.isBlank);
  const blankTile = bag.find((tile) => tile.isBlank);
  const placedLetter = toPlacedTile(letterTile);
  const placedBlank = toPlacedTile(blankTile, "q");

  assert.equal(placedLetter.letter, letterTile.letter);
  assert.equal(placedLetter.id, letterTile.id);
  assert.equal(Object.isFrozen(placedLetter), true);
  assert.equal(placedBlank.letter, "Q");
  assert.equal(placedBlank.value, 0);
  assert.equal(placedBlank.isBlank, true);
  assert.equal(toRackTile(placedBlank).letter, null);
  assert.equal(toRackTile(placedBlank).value, 0);
  assert.equal(toRackTile(placedLetter).letter, letterTile.letter);
  assert.throws(() => toPlacedTile(blankTile), /letra/);
  assert.throws(() => toPlacedTile(letterTile, "Z"), /não corresponde/);
});
