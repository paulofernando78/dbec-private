import assert from "node:assert/strict";
import { test } from "node:test";

import {
  createEmptyBoard,
  extractWords,
  scoreWords,
} from "./index.mjs";

let nextTileId = 0;

const placed = (letter, value = 1, isBlank = false) => {
  nextTileId += 1;
  return Object.freeze({
    id: `score-test-tile-${nextTileId}`,
    letter,
    value,
    isBlank,
  });
};

const at = (row, col, letter, value = 1, isBlank = false) => ({
  row,
  col,
  tile: placed(letter, value, isBlank),
});

const put = (board, row, col, letter, value = 1) => {
  board[row][col] = placed(letter, value);
  return board[row][col];
};

const score = (board, placements) =>
  scoreWords({
    words: extractWords({ board, placements }),
    placements,
  });

test("a primeira jogada no centro dobra a palavra", () => {
  const board = createEmptyBoard();
  const placements = [
    at(7, 5, "H", 4),
    at(7, 6, "E", 1),
    at(7, 7, "L", 1),
    at(7, 8, "L", 1),
    at(7, 9, "O", 1),
  ];
  const result = score(board, placements);

  assert.equal(result.words.length, 1);
  assert.equal(result.words[0].word, "HELLO");
  assert.equal(result.words[0].letterPoints, 8);
  assert.equal(result.words[0].wordMultiplier, 2);
  assert.equal(result.words[0].points, 16);
  assert.equal(result.bingo, 0);
  assert.equal(result.total, 16);

  const center = result.words[0].cells.find(
    (cell) => cell.row === 7 && cell.col === 7,
  );
  assert.equal(center.bonus, "DW");
  assert.equal(center.applied, true);
});

test("uma casa DL dobra somente a letra nova", () => {
  const board = createEmptyBoard();
  const placements = [
    at(0, 3, "C", 3),
    at(0, 4, "A", 1),
    at(0, 5, "T", 1),
  ];
  const result = score(board, placements);

  assert.equal(result.words[0].word, "CAT");
  assert.equal(result.words[0].letterPoints, 8);
  assert.equal(result.words[0].wordMultiplier, 1);
  assert.equal(result.total, 8);

  const c = result.words[0].cells[0];
  assert.equal(c.bonus, "DL");
  assert.equal(c.letterMultiplier, 2);
  assert.equal(c.points, 6);
});

test("uma casa TW multiplica a palavra inteira", () => {
  const board = createEmptyBoard();
  const placements = [
    at(0, 3, "C", 3),
    at(0, 4, "A", 1),
    at(0, 5, "T", 1),
    at(0, 6, "S", 1),
    at(0, 7, "X", 1),
  ];
  const result = score(board, placements);

  assert.equal(result.words[0].word, "CATSX");
  assert.equal(result.words[0].letterPoints, 10);
  assert.equal(result.words[0].wordMultiplier, 3);
  assert.equal(result.total, 30);
});

test("dois DW na mesma palavra multiplicam por quatro", () => {
  const board = createEmptyBoard();
  const placements = Array.from({ length: 7 }, (_, index) =>
    at(4, 4 + index, "A", 1),
  );
  const result = score(board, placements);

  assert.equal(result.words[0].wordMultiplier, 4);
  assert.equal(result.words[0].letterPoints, 7);
  assert.equal(result.words[0].points, 28);
  assert.equal(result.bingo, 50);
  assert.equal(result.total, 78);
});

test("bônus de palavra só vale para peças novas", () => {
  const board = createEmptyBoard();
  put(board, 0, 3, "C", 3);
  const placements = [at(0, 4, "A", 1), at(0, 5, "T", 1)];
  const result = score(board, placements);

  const c = result.words[0].cells.find((cell) => cell.tile.letter === "C");
  assert.equal(c.isNew, false);
  assert.equal(c.bonus, "DL");
  assert.equal(c.applied, false);
  assert.equal(c.letterMultiplier, 1);
  assert.equal(result.words[0].letterPoints, 5);
  assert.equal(result.total, 5);

  const dwBoard = createEmptyBoard();
  put(dwBoard, 4, 4, "C", 3);
  const dwPlacements = [at(4, 5, "A", 1), at(4, 6, "T", 1)];
  const dwResult = score(dwBoard, dwPlacements);

  assert.equal(dwResult.words[0].wordMultiplier, 1);
  assert.equal(dwResult.total, 5);
});

test("uma peça nova em DL dobra a letra nas duas palavras", () => {
  const board = createEmptyBoard();
  put(board, 3, 1, "A", 1);
  put(board, 4, 0, "A", 1);
  const placements = [at(3, 0, "C", 3)];
  const result = score(board, placements);

  assert.equal(result.words.length, 2);
  assert.equal(result.words.every((word) => word.word === "CA"), true);
  assert.equal(
    result.words.every((word) =>
      word.cells
        .filter((cell) => cell.isNew)
        .every((cell) => cell.letterMultiplier === 2),
    ),
    true,
  );
  assert.equal(result.total, 14);
});

test("curinga vale zero, mas a palavra continua válida", () => {
  const board = createEmptyBoard();
  const placements = [
    at(0, 3, "A", 0, true),
    at(0, 4, "T", 1),
  ];
  const result = score(board, placements);

  assert.equal(result.words[0].word, "AT");
  assert.equal(result.words[0].letterPoints, 1);
  assert.equal(result.total, 1);

  const blankCell = result.words[0].cells[0];
  assert.equal(blankCell.tile.isBlank, true);
  assert.equal(blankCell.value, 0);
});

test("seis peças não recebem bônus de sete", () => {
  const board = createEmptyBoard();
  const placements = Array.from({ length: 6 }, (_, index) =>
    at(4, 4 + index, "A", 1),
  );
  const result = score(board, placements);

  assert.equal(result.bingo, 0);
  assert.equal(result.words[0].wordMultiplier, 2);
  assert.equal(result.total, 12);
});

test("a ordem das posições não altera a pontuação", () => {
  const board = createEmptyBoard();
  const placements = [
    at(7, 5, "H", 4),
    at(7, 6, "E", 1),
    at(7, 7, "L", 1),
    at(7, 8, "L", 1),
    at(7, 9, "O", 1),
  ];
  const shuffled = [...placements].reverse();
  const first = score(board, placements);
  const second = score(board, shuffled);

  assert.deepEqual(first, second);
});

test("a pontuação não muta palavras nem posições", () => {
  const board = createEmptyBoard();
  const placements = [at(0, 3, "C", 3), at(0, 4, "A", 1)];
  const words = extractWords({ board, placements });
  const wordsBefore = words.map((word) => ({
    ...word,
    cells: word.cells.map((cell) => ({ ...cell })),
  }));
  const placementsBefore = placements.map((placement) => ({
    ...placement,
    tile: { ...placement.tile },
  }));

  scoreWords({ words, placements });

  assert.deepEqual(words, wordsBefore);
  assert.deepEqual(placements, placementsBefore);
});

test("sem palavras formadas a pontuação é zero", () => {
  const result = scoreWords({ words: [], placements: [] });

  assert.deepEqual(result, { total: 0, bingo: 0, words: [] });
});
