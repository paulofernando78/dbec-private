import assert from "node:assert/strict";
import { test } from "node:test";

import {
  applyAction,
  chooseBotAction,
  createEmptyBoard,
  createGame,
  createWordIndex,
  toPlacedTile,
} from "./index.mjs";

const players = [
  { id: "bot", name: "Bot", kind: "bot", botLevel: "medium" },
  { id: "human", name: "Human", kind: "human" },
];

const tileFor = (tiles, letter) =>
  tiles.find((tile) =>
    letter === "?"
      ? tile.isBlank
      : !tile.isBlank && tile.letter === letter,
  );

const setRack = (state, playerIndex, letters) => {
  const bag = [...state.bag];
  const nextPlayers = state.players.map((player) => ({
    ...player,
    rack: [...player.rack],
  }));
  const target = nextPlayers[playerIndex];

  bag.push(...target.rack);
  target.rack = [];

  for (const letter of letters) {
    const index = bag.findIndex((tile) =>
      letter === "?"
        ? tile.isBlank
        : !tile.isBlank && tile.letter === letter,
    );
    if (index < 0) throw new Error(`Peça ausente: ${letter}`);
    target.rack.push(bag.splice(index, 1)[0]);
  }

  return { ...state, bag, players: nextPlayers };
};

const placeExisting = (base, entries) => {
  const board = createEmptyBoard();
  for (const [letter, row, col] of entries) {
    board[row][col] = toPlacedTile(tileFor(base.bag, letter));
  }
  return board;
};

test("o bot encontra uma jogada inicial que cobre o centro", () => {
  const state = setRack(
    createGame({ players, seed: "bot-first" }),
    0,
    ["C", "A", "T", "S", "D", "O", "G"],
  );
  const wordIndex = createWordIndex(["CAT", "CATS", "DOG", "DOGS", "AT", "AS"]);

  const choice = chooseBotAction({
    state,
    wordIndex,
    level: "medium",
  });

  assert.ok(choice);
  assert.equal(choice.action.type, "play");
  assert.equal(choice.action.playerId, "bot");
  assert.equal(choice.action.turnNumber, 1);

  const repeated = chooseBotAction({ state, wordIndex, level: "medium" });
  assert.deepEqual(repeated, choice);

  const result = applyAction({
    state,
    action: choice.action,
    lexicon: wordIndex,
  });
  assert.equal(result.ok, true);
  assert.equal(Boolean(result.state.board[7][7]), true);
  assert.equal(result.state.players[0].score > 0, true);
});

test("o bot usa letras existentes para estender uma palavra", () => {
  const base = setRack(
    createGame({ players, seed: "bot-hook" }),
    0,
    ["S", "B", "B", "D", "D", "F", "G"],
  );
  const board = placeExisting(base, [
    ["C", 7, 6],
    ["A", 7, 7],
    ["T", 7, 8],
  ]);
  const state = { ...base, board };
  const wordIndex = createWordIndex(["CAT", "CATS"]);

  const choice = chooseBotAction({
    state,
    wordIndex,
    level: "medium",
  });

  assert.ok(choice);
  assert.equal(choice.action.type, "play");
  assert.equal(choice.action.placements.length, 1);

  const placement = choice.action.placements[0];
  assert.deepEqual(
    { row: placement.row, col: placement.col, letter: placement.tile.letter },
    { row: 7, col: 9, letter: "S" },
  );

  const result = applyAction({
    state,
    action: choice.action,
    lexicon: wordIndex,
  });
  assert.equal(result.ok, true);
  assert.equal(result.state.board[7][9].letter, "S");
});

test("o bot resolve curinga escolhendo a letra da palavra", () => {
  const state = setRack(
    createGame({ players, seed: "bot-blank" }),
    0,
    ["C", "?", "T", "B", "B", "D", "D"],
  );
  const wordIndex = createWordIndex(["CAT"]);

  const choice = chooseBotAction({
    state,
    wordIndex,
    level: "medium",
  });

  assert.ok(choice);
  assert.equal(choice.action.type, "play");

  const letters = choice.action.placements
    .map((placement) => placement.tile.letter)
    .sort()
    .join("");
  assert.equal(letters, "ACT");

  const blank = choice.action.placements.find(
    (placement) => placement.tile.isBlank,
  );
  assert.equal(blank.tile.letter, "A");

  const result = applyAction({
    state,
    action: choice.action,
    lexicon: wordIndex,
  });
  assert.equal(result.ok, true);
});

test("sem jogada o bot troca peças ou passa", () => {
  const state = setRack(
    createGame({ players, seed: "bot-fallback" }),
    0,
    ["B", "B", "D", "D", "F", "G", "G"],
  );
  const wordIndex = createWordIndex(["CAT"]);

  const exchange = chooseBotAction({
    state,
    wordIndex,
    level: "medium",
  });

  assert.ok(exchange);
  assert.equal(exchange.action.type, "exchange");
  assert.equal(exchange.action.tileIds.length, 3);

  const noBag = { ...state, bag: [] };
  const pass = chooseBotAction({
    state: noBag,
    wordIndex,
    level: "medium",
  });

  assert.ok(pass);
  assert.equal(pass.action.type, "pass");
});

test("o nível médio prefere a jogada de maior pontuação", () => {
  const state = setRack(
    createGame({ players, seed: "bot-score" }),
    0,
    ["C", "A", "T", "S", "B", "B", "D"],
  );
  const wordIndex = createWordIndex(["CAT", "CATS", "AT", "AS", "SAT"]);

  const choice = chooseBotAction({
    state,
    wordIndex,
    level: "medium",
  });

  assert.ok(choice);
  assert.equal(choice.action.type, "play");
  assert.equal(choice.action.placements.length, 4);
  assert.equal(
    choice.action.placements
      .map((placement) => placement.tile.letter)
      .sort()
      .join(""),
    "ACST",
  );
});
