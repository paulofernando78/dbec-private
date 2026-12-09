import assert from "node:assert/strict";
import { test } from "node:test";

import {
  BLANK,
  BOARD_SIZE,
  BONUS,
  BONUS_COUNTS,
  BONUS_LAYOUT,
  CENTER,
  LETTERS,
  MAX_PLAYERS,
  MIN_PLAYERS,
  TILE_DISTRIBUTION,
  TILE_POINTS_TOTAL,
  TILE_TOTAL,
  TILE_VALUES,
  cellKey,
  createEmptyBoard,
  createRngState,
  createTileBag,
  getBonus,
  isCenter,
  isInsideBoard,
  normalizeSeed,
  nextRandom,
  randomInt,
  shuffle,
} from "./index.mjs";

test("o tabuleiro tem 15x15 casas", () => {
  assert.equal(BOARD_SIZE, 15);
  assert.equal(BONUS_LAYOUT.length, BOARD_SIZE);

  for (const row of BONUS_LAYOUT) {
    assert.equal(row.length, BOARD_SIZE);
  }
});

test("o layout usa as quantidades clássicas de bônus", () => {
  assert.deepEqual(BONUS_COUNTS, {
    DL: 24,
    TL: 12,
    DW: 17,
    TW: 8,
  });

  const counts = { DL: 0, TL: 0, DW: 0, TW: 0 };
  for (const row of BONUS_LAYOUT) {
    for (const bonus of row) {
      if (bonus) counts[bonus] += 1;
    }
  }
  assert.deepEqual(counts, BONUS_COUNTS);
});

test("o layout é simétrico e o centro é palavra dupla", () => {
  assert.deepEqual(CENTER, { row: 7, col: 7 });
  assert.equal(getBonus(7, 7), BONUS.DOUBLE_WORD);
  assert.equal(isCenter(7, 7), true);
  assert.equal(isCenter(7, 8), false);

  for (let row = 0; row < BOARD_SIZE; row += 1) {
    for (let col = 0; col < BOARD_SIZE; col += 1) {
      const bonus = BONUS_LAYOUT[row][col];
      assert.equal(bonus, BONUS_LAYOUT[col][row]);
      assert.equal(bonus, BONUS_LAYOUT[row][BOARD_SIZE - 1 - col]);
      assert.equal(bonus, BONUS_LAYOUT[BOARD_SIZE - 1 - row][col]);
    }
  }
});

test("limites e coordenadas do tabuleiro", () => {
  assert.equal(isInsideBoard(0, 0), true);
  assert.equal(isInsideBoard(14, 14), true);
  assert.equal(isInsideBoard(-1, 0), false);
  assert.equal(isInsideBoard(0, -1), false);
  assert.equal(isInsideBoard(15, 0), false);
  assert.equal(isInsideBoard(0, 15), false);
  assert.equal(isInsideBoard(1.5, 2), false);
  assert.equal(getBonus(-1, 0), null);
  assert.equal(getBonus(15, 0), null);
  assert.equal(cellKey(7, 7), "7:7");
});

test("cada linha do tabuleiro é independente", () => {
  const board = createEmptyBoard();
  assert.equal(board.length, BOARD_SIZE);
  assert.equal(board.every((row) => row.length === BOARD_SIZE), true);
  assert.equal(board.every((row) => row.every((cell) => cell === null)), true);
  assert.notEqual(board[0], board[1]);

  board[0][0] = "x";
  assert.equal(board[1][0], null);
  assert.equal(board[0][1], null);
});

test("a distribuição tem 100 peças e 187 pontos", () => {
  const bag = createTileBag();

  assert.equal(TILE_TOTAL, 100);
  assert.equal(TILE_POINTS_TOTAL, 187);
  assert.equal(bag.length, 100);
  assert.equal(new Set(bag.map((tile) => tile.id)).size, 100);

  assert.equal(
    Object.keys(TILE_DISTRIBUTION).sort().join(""),
    [...LETTERS, BLANK].sort().join(""),
  );

  for (const [letter, count] of Object.entries(TILE_DISTRIBUTION)) {
    const matching = bag.filter((tile) =>
      tile.isBlank ? letter === BLANK : tile.letter === letter,
    );
    assert.equal(matching.length, count, `quantidade errada para ${letter}`);
  }

  const blanks = bag.filter((tile) => tile.isBlank);
  assert.equal(blanks.length, 2);
  assert.equal(blanks.every((tile) => tile.letter === null), true);
  assert.equal(blanks.every((tile) => tile.value === 0), true);

  for (const tile of bag.filter((candidate) => !candidate.isBlank)) {
    assert.equal(tile.value, TILE_VALUES[tile.letter]);
    assert.equal(Object.isFrozen(tile), true);
  }

  assert.equal(bag.reduce((total, tile) => total + tile.value, 0), 187);
});

test("cada saco novo é independente", () => {
  const first = createTileBag();
  const second = createTileBag();

  assert.notEqual(first, second);
  assert.notEqual(first[0], second[0]);
  assert.deepEqual(first, second);
});

test("o RNG é determinístico por seed", () => {
  const seed = createRngState("scramble-foundation");
  const sameSeed = createRngState("scramble-foundation");

  assert.equal(seed, sameSeed);
  assert.equal(seed, normalizeSeed("scramble-foundation"));
  assert.equal(normalizeSeed(42), 42);
  assert.notEqual(seed, createRngState("scramble-foundation-2"));

  let firstState = seed;
  let secondState = sameSeed;
  const firstSequence = [];
  const secondSequence = [];

  for (let index = 0; index < 32; index += 1) {
    const first = nextRandom(firstState);
    const second = nextRandom(secondState);
    firstState = first.state;
    secondState = second.state;
    firstSequence.push(first.value);
    secondSequence.push(second.value);

    assert.equal(first.state, first.state >>> 0);
    assert.equal(Number.isInteger(first.state), true);
  }

  assert.deepEqual(firstSequence, secondSequence);
  assert.equal(firstSequence.every((value) => value >= 0 && value < 1), true);
});

test("randomInt respeita o limite e avança o estado", () => {
  let state = createRngState("scramble-random-int");

  for (let index = 0; index < 100; index += 1) {
    const step = randomInt(state, 7);
    assert.equal(Number.isInteger(step.value), true);
    assert.equal(step.value >= 0 && step.value < 7, true);
    assert.notEqual(step.state, state);
    state = step.state;
  }

  assert.throws(() => randomInt(state, 0), RangeError);
  assert.throws(() => randomInt(state, 1.5), RangeError);
});

test("shuffle não muta a entrada e é reproduzível", () => {
  const input = Array.from({ length: 24 }, (_, index) => index);
  const original = [...input];
  const seed = createRngState("scramble-shuffle");

  const first = shuffle(input, seed);
  const second = shuffle(input, seed);
  const different = shuffle(input, seed + 1);

  assert.deepEqual(input, original);
  assert.deepEqual(first, second);
  assert.notDeepEqual(first.items, different.items);
  assert.deepEqual(
    [...first.items].sort((left, right) => left - right),
    original,
  );
  assert.equal(shuffle([], seed).items.length, 0);
});

test("as constantes de jogadores refletem o multiplayer", () => {
  assert.equal(MIN_PLAYERS, 2);
  assert.equal(MAX_PLAYERS, 4);
});
