import assert from "node:assert/strict";
import { test } from "node:test";

import {
  SCRABBLE_ERROR,
  buildProposedBoard,
  createEmptyBoard,
  createWordChecker,
  createWordCheckerFromText,
  createWordIndex,
  extractWords,
  normalizeWord,
  parseWordList,
  validateWords,
} from "./index.mjs";

let nextTileId = 0;

const placed = (letter) => {
  nextTileId += 1;
  return Object.freeze({
    id: `word-test-tile-${nextTileId}`,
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

const put = (board, row, col, letter) => {
  board[row][col] = placed(letter);
  return board[row][col];
};

const findWord = (words, word) => words.find((entry) => entry.word === word);

test("normaliza e filtra a lista de palavras", () => {
  assert.equal(normalizeWord("  cat "), "CAT");
  assert.deepEqual(
    [...parseWordList("cat\nAT cat a 123 CAFÉ hello extra-long")].sort(),
    ["AT", "CAT", "HELLO"],
  );

  const lexicon = createWordChecker(["cat", "AT", "a", "CAFÉ", "extra-long"]);
  assert.equal(lexicon.hasWord("cat"), true);
  assert.equal(lexicon.hasWord("At"), true);
  assert.equal(lexicon.hasWord("a"), false);
  assert.equal(lexicon.hasWord("cafe"), false);
  assert.equal(lexicon.hasWord("extra-long"), false);

  const fromText = createWordCheckerFromText("CAT\nDOG");
  assert.equal(fromText.hasWord("cat"), true);
  assert.equal(fromText.hasWord("dog"), true);
  assert.equal(fromText.hasWord("bird"), false);
});

test("o índice de palavras responde a prefixos", () => {
  const index = createWordIndex(["cat", "car", "cart", "dog", "at", "CAT"]);

  assert.equal(index.hasWord("cat"), true);
  assert.equal(index.hasWord("ca"), false);
  assert.equal(index.hasPrefix("ca"), true);
  assert.equal(index.hasPrefix("cb"), false);
  assert.equal(index.hasPrefix(""), true);
  assert.deepEqual(index.wordsWithPrefix("ca"), ["CAR", "CART", "CAT"]);
  assert.deepEqual(index.wordsWithPrefix("zz"), []);
  assert.deepEqual(index.words, ["AT", "CAR", "CART", "CAT", "DOG"]);
});

test("buildProposedBoard copia o tabuleiro e coloca as peças novas", () => {
  const board = createEmptyBoard();
  const placements = [at(7, 7, "C"), at(7, 8, "A")];
  const proposed = buildProposedBoard(board, placements);

  assert.equal(proposed[7][7].letter, "C");
  assert.equal(proposed[7][8].letter, "A");
  assert.equal(board[7][7], null);
  assert.notEqual(proposed, board);
  assert.notEqual(proposed[7], board[7]);

  assert.throws(
    () => buildProposedBoard(proposed, [at(7, 7, "X")]),
    /já está ocupada/,
  );
  assert.throws(
    () => buildProposedBoard(board, [at(15, 0, "X")]),
    /fora do tabuleiro/,
  );
});

test("extrai a palavra principal uma única vez", () => {
  const board = createEmptyBoard();
  const placements = [
    at(7, 7, "L"),
    at(7, 5, "H"),
    at(7, 9, "O"),
    at(7, 6, "E"),
    at(7, 8, "L"),
  ];
  const words = extractWords({ board, placements });

  assert.equal(words.length, 1);
  assert.equal(words[0].word, "HELLO");
  assert.equal(words[0].direction, "across");
  assert.equal(words[0].row, 7);
  assert.equal(words[0].col, 5);
  assert.equal(words[0].cells.length, 5);
  assert.equal(words[0].cells.every((cell) => cell.isNew), true);
  assert.equal(words[0].newTileIds.length, 5);
});

test("extrai a palavra principal e as palavras cruzadas", () => {
  const board = createEmptyBoard();
  put(board, 7, 7, "A");
  put(board, 6, 6, "D");
  const placements = [at(7, 6, "C"), at(7, 8, "T")];
  const words = extractWords({ board, placements });

  assert.equal(words.length, 2);

  const main = findWord(words, "CAT");
  assert.ok(main);
  assert.equal(main.direction, "across");
  assert.deepEqual(main.newTileIds, [placements[0].tile.id, placements[1].tile.id]);
  assert.equal(main.cells.find((cell) => cell.tile.letter === "A").isNew, false);

  const cross = findWord(words, "DC");
  assert.ok(cross);
  assert.equal(cross.direction, "down");
  assert.deepEqual(cross.newTileIds, [placements[0].tile.id]);
});

test("uma peça só pode formar uma palavra em cada eixo", () => {
  const board = createEmptyBoard();
  put(board, 7, 6, "C");
  put(board, 7, 8, "T");
  put(board, 6, 7, "A");
  put(board, 8, 7, "T");
  const placements = [at(7, 7, "A")];
  const words = extractWords({ board, placements });

  assert.equal(words.length, 2);
  assert.ok(findWord(words, "CAT"));
  assert.ok(findWord(words, "AAT"));
  assert.equal(findWord(words, "CAT").newTileIds.length, 1);
  assert.equal(findWord(words, "AAT").newTileIds.length, 1);
});

test("a varredura respeita as bordas do tabuleiro", () => {
  const board = createEmptyBoard();
  put(board, 0, 2, "C");
  const placements = [at(0, 0, "A"), at(0, 1, "B")];
  const words = extractWords({ board, placements });

  assert.equal(words.length, 1);
  assert.equal(words[0].word, "ABC");
  assert.deepEqual(
    { row: words[0].row, col: words[0].col },
    { row: 0, col: 0 },
  );
});

test("validateWords aceita palavras válidas e rejeita as demais", () => {
  const board = createEmptyBoard();
  put(board, 7, 7, "A");
  put(board, 6, 6, "D");
  const placements = [at(7, 6, "C"), at(7, 8, "T")];
  const words = extractWords({ board, placements });

  const valid = validateWords({
    words,
    placements,
    lexicon: createWordChecker(["CAT", "DC"]),
  });
  assert.equal(valid.ok, true);
  assert.equal(valid.words.length, 2);

  const missingMain = validateWords({
    words,
    placements,
    lexicon: createWordChecker(["DC"]),
  });
  assert.equal(missingMain.ok, false);
  assert.equal(missingMain.code, SCRABBLE_ERROR.WORD_NOT_IN_LEXICON);
  assert.equal(missingMain.details.word, "CAT");

  const missingCross = validateWords({
    words,
    placements,
    lexicon: createWordChecker(["CAT"]),
  });
  assert.equal(missingCross.ok, false);
  assert.equal(missingCross.code, SCRABBLE_ERROR.WORD_NOT_IN_LEXICON);
  assert.equal(missingCross.details.word, "DC");
});

test("validateWords recusa jogada sem palavra formada", () => {
  const empty = validateWords({
    words: [],
    placements: [],
    lexicon: createWordChecker(["CAT"]),
  });
  assert.equal(empty.ok, false);
  assert.equal(empty.code, SCRABBLE_ERROR.NO_WORDS_FORMED);

  const board = createEmptyBoard();
  put(board, 7, 7, "A");
  const placements = [at(7, 8, "T")];
  const words = extractWords({ board, placements });
  const extra = at(0, 0, "X");
  const uncovered = validateWords({
    words,
    placements: [...placements, extra],
    lexicon: createWordChecker(["AT"]),
  });
  assert.equal(uncovered.ok, false);
  assert.equal(uncovered.code, SCRABBLE_ERROR.NO_WORDS_FORMED);
  assert.equal(uncovered.details.tileId, extra.tile.id);
});

test("a extração não muta o tabuleiro nem as posições", () => {
  const board = createEmptyBoard();
  put(board, 7, 7, "A");
  const placements = [at(7, 6, "C"), at(7, 8, "T")];
  const boardBefore = board.map((row) => [...row]);
  const placementsBefore = placements.map((placement) => ({
    ...placement,
    tile: { ...placement.tile },
  }));

  extractWords({ board, placements });

  assert.deepEqual(board, boardBefore);
  assert.deepEqual(placements, placementsBefore);
});
