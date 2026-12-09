import assert from "node:assert/strict";
import { test } from "node:test";

import {
  SCRAMBLE_ERROR,
  analyzePlay,
  applyAction,
  assertTileConservation,
  createEmptyBoard,
  createGame,
  createWordChecker,
  rackValue,
  toPlacedTile,
} from "./index.mjs";

const players = [
  { id: "p1", name: "Player One", kind: "human" },
  { id: "p2", name: "Player Two", kind: "human" },
];

const fourPlayers = [
  { id: "p1", name: "Player One", kind: "human" },
  { id: "p2", name: "Bot Two", kind: "bot", botLevel: "hard" },
  { id: "p3", name: "Player Three", kind: "human" },
  { id: "p4", name: "Bot Four", kind: "bot", botLevel: "easy" },
];

const totalTiles = (state) =>
  assertTileConservation(
    [state.board, state.bag, ...state.players.map((player) => player.rack)],
    100,
  );

const tileFor = (tiles, letter) =>
  tiles.find((tile) =>
    letter === "?"
      ? tile.isBlank
      : !tile.isBlank && tile.letter === letter,
  );

// Move a peça do rack para o saco e compra letras específicas. Mantém as 100
// peças e serve apenas para montar cenários determinísticos nos testes.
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
    if (index < 0) throw new Error(`Carta ausente no saco: ${letter}`);
    target.rack.push(bag.splice(index, 1)[0]);
  }

  return { ...state, bag, players: nextPlayers };
};

const placementsFor = (state, playerIndex, entries) => {
  const rack = [...state.players[playerIndex].rack];

  return entries.map(([letter, row, col]) => {
    const index = rack.findIndex((tile) =>
      letter === "?"
        ? tile.isBlank
        : !tile.isBlank && tile.letter === letter,
    );
    if (index < 0) throw new Error(`Peça ausente no rack: ${letter}`);
    const [tile] = rack.splice(index, 1);

    return {
      row,
      col,
      tile: toPlacedTile(tile, letter === "?" ? "Q" : letter),
    };
  });
};

const actionFor = (state, playerIndex, type, extra = {}) => ({
  type,
  playerId: state.players[playerIndex].id,
  turnNumber: state.turnNumber,
  ...extra,
});

test("createGame distribui racks, saco e estado inicial", () => {
  const state = createGame({ players, seed: "engine-create" });

  assert.equal(state.players.length, 2);
  assert.equal(state.players[0].rack.length, 7);
  assert.equal(state.players[1].rack.length, 7);
  assert.equal(state.bag.length, 86);
  assert.equal(state.currentPlayerIndex, 0);
  assert.equal(state.turnNumber, 1);
  assert.equal(state.scorelessTurns, 0);
  assert.equal(state.status, "playing");
  assert.equal(state.result, null);
  assert.deepEqual(state.board, createEmptyBoard());
  assert.equal(state.players.every((player) => player.score === 0), true);
  totalTiles(state);

  assert.deepEqual(JSON.parse(JSON.stringify(state)), state);

  const four = createGame({ players: fourPlayers, seed: "engine-four" });
  assert.equal(four.players.length, 4);
  assert.equal(four.bag.length, 72);
  assert.equal(four.players[1].kind, "bot");
  assert.equal(four.players[1].botLevel, "hard");
  assert.equal(four.players[3].botLevel, "easy");
  totalTiles(four);
});

test("createGame recusa configurações inválidas", () => {
  assert.throws(
    () => createGame({ players: [players[0]], seed: "x" }),
    RangeError,
  );
  assert.throws(
    () =>
      createGame({
        players: [...fourPlayers, { id: "p5", name: "Five", kind: "human" }],
        seed: "x",
      }),
    RangeError,
  );
  assert.throws(
    () =>
      createGame({
        players: [players[0], { ...players[1], id: "p1" }],
        seed: "x",
      }),
    /duplicado/,
  );
  assert.throws(
    () =>
      createGame({
        players: [players[0], { id: "p2", name: "Two", kind: "alien" }],
        seed: "x",
      }),
    /human ou bot/,
  );
  assert.throws(
    () => createGame({ players, seed: undefined }),
    /seed/,
  );
  assert.throws(
    () => createGame({ players, seed: "x", maxScorelessTurns: 0 }),
    RangeError,
  );
});

test("a primeira jogada valida, pontua e alterna o turno", () => {
  const base = createGame({ players, seed: "engine-first-play" });
  const before = setRack(base, 0, ["H", "E", "L", "L", "O", "A", "B"]);
  const snapshot = JSON.parse(JSON.stringify(before));
  const placements = placementsFor(before, 0, [
    ["H", 7, 5],
    ["E", 7, 6],
    ["L", 7, 7],
    ["L", 7, 8],
    ["O", 7, 9],
  ]);
  const lexicon = createWordChecker(["HELLO"]);

  const preview = analyzePlay({
    state: before,
    playerId: "p1",
    placements,
    lexicon,
  });
  assert.equal(preview.ok, true);
  assert.equal(preview.score.total, 16);
  assert.equal(preview.words[0].word, "HELLO");
  assert.deepEqual(before, snapshot);

  const result = applyAction({
    state: before,
    action: {
      type: "play",
      playerId: "p1",
      turnNumber: 1,
      placements,
    },
    lexicon,
  });

  assert.equal(result.ok, true);
  assert.equal(result.events.type, "play");
  assert.equal(result.events.gameOver, false);
  assert.equal(result.events.score.total, 16);
  assert.equal(result.events.nextPlayerId, "p2");
  assert.equal(result.state.players[0].score, 16);
  assert.equal(result.state.players[0].rack.length, 7);
  assert.equal(result.state.currentPlayerIndex, 1);
  assert.equal(result.state.turnNumber, 2);
  assert.equal(result.state.bag.length, before.bag.length - 5);
  assert.equal(result.state.moveLog.length, 1);
  assert.equal(result.state.moveLog[0].type, "play");
  assert.equal(result.state.moveLog[0].score, 16);
  assert.equal(result.state.board[7][7].letter, "L");
  assert.deepEqual(before, snapshot);
  totalTiles(result.state);
});

test("turno errado, ação antiga e ação desconhecida são recusados", () => {
  const base = createGame({ players, seed: "engine-turn-checks" });
  const before = setRack(base, 0, ["H", "E", "L", "L", "O"]);
  const placements = placementsFor(before, 0, [
    ["H", 7, 5],
    ["E", 7, 6],
    ["L", 7, 7],
    ["L", 7, 8],
    ["O", 7, 9],
  ]);
  const played = applyAction({
    state: before,
    action: {
      type: "play",
      playerId: "p1",
      turnNumber: 1,
      placements,
    },
    lexicon: createWordChecker(["HELLO"]),
  });
  assert.equal(played.ok, true);

  const stale = applyAction({
    state: played.state,
    action: {
      type: "pass",
      playerId: "p2",
      turnNumber: 1,
    },
    lexicon: createWordChecker(["HELLO"]),
  });
  assert.equal(stale.ok, false);
  assert.equal(stale.code, SCRAMBLE_ERROR.STALE_TURN);

  const wrongPlayer = applyAction({
    state: played.state,
    action: {
      type: "pass",
      playerId: "p1",
      turnNumber: 2,
    },
    lexicon: createWordChecker(["HELLO"]),
  });
  assert.equal(wrongPlayer.ok, false);
  assert.equal(wrongPlayer.code, SCRAMBLE_ERROR.NOT_YOUR_TURN);

  const invalid = applyAction({
    state: played.state,
    action: { type: "dance", playerId: "p2", turnNumber: 2 },
    lexicon: createWordChecker(["HELLO"]),
  });
  assert.equal(invalid.ok, false);
  assert.equal(invalid.code, SCRAMBLE_ERROR.INVALID_ACTION);
});

test("peça de outro jogador e palavra inválida não passam", () => {
  const base = createGame({ players, seed: "engine-invalid-play" });
  const state = setRack(base, 0, ["C", "A", "T"]);
  const foreignTile = state.players[1].rack[0];

  const foreign = applyAction({
    state,
    action: {
      type: "play",
      playerId: "p1",
      turnNumber: 1,
      placements: [{ row: 7, col: 7, tile: foreignTile }],
    },
    lexicon: createWordChecker(["CAT"]),
  });
  assert.equal(foreign.ok, false);
  assert.equal(foreign.code, SCRAMBLE_ERROR.TILE_NOT_IN_RACK);

  const invalidWord = applyAction({
    state,
    action: actionFor(state, 0, "play", {
      placements: placementsFor(state, 0, [
        ["C", 7, 7],
        ["A", 7, 8],
        ["T", 7, 9],
      ]),
    }),
    lexicon: createWordChecker(["DOG"]),
  });
  assert.equal(invalidWord.ok, false);
  assert.equal(invalidWord.code, SCRAMBLE_ERROR.WORD_NOT_IN_LEXICON);
  assert.equal(invalidWord.details.word, "CAT");
  assert.deepEqual(state, setRack(base, 0, ["C", "A", "T"]));
});

test("exchange troca peças, mantém o rack e consome o turno", () => {
  const base = createGame({ players, seed: "engine-exchange" });
  const state = setRack(base, 0, ["A", "B", "C", "D", "E", "F", "G"]);
  const tileIds = state.players[0].rack.slice(0, 2).map((tile) => tile.id);
  const bagBefore = state.bag.length;
  const rngBefore = state.rngState;

  const result = applyAction({
    state,
    action: actionFor(state, 0, "exchange", { tileIds }),
    lexicon: createWordChecker(["CAT"]),
  });

  assert.equal(result.ok, true);
  assert.equal(result.events.type, "exchange");
  assert.equal(result.events.returnedCount, 2);
  assert.equal(result.events.drawnCount, 2);
  assert.equal(result.state.players[0].rack.length, 7);
  assert.equal(result.state.bag.length, bagBefore);
  assert.notEqual(result.state.rngState, rngBefore);
  assert.equal(result.state.currentPlayerIndex, 1);
  assert.equal(result.state.turnNumber, 2);
  assert.equal(result.state.scorelessTurns, 1);
  assert.equal(result.state.moveLog[0].type, "exchange");
  totalTiles(result.state);

  const empty = applyAction({
    state: result.state,
    action: {
      type: "exchange",
      playerId: "p2",
      turnNumber: 2,
      tileIds: [],
    },
    lexicon: createWordChecker(["CAT"]),
  });
  assert.equal(empty.ok, false);
  assert.equal(empty.code, SCRAMBLE_ERROR.NO_TILES_SELECTED);

  const lowBag = {
    ...setRack(base, 0, ["A", "B", "C"]),
    bag: base.bag.slice(0, 6),
  };
  const notAllowed = applyAction({
    state: lowBag,
    action: {
      type: "exchange",
      playerId: "p1",
      turnNumber: 1,
      tileIds: [lowBag.players[0].rack[0].id],
    },
    lexicon: createWordChecker(["CAT"]),
  });
  assert.equal(notAllowed.ok, false);
  assert.equal(notAllowed.code, SCRAMBLE_ERROR.EXCHANGE_NOT_ALLOWED);
});

test("passes consecutivos encerram a partida por falta de pontuação", () => {
  const state = createGame({
    players,
    seed: "engine-scoreless",
    maxScorelessTurns: 2,
  });
  const first = applyAction({
    state,
    action: actionFor(state, 0, "pass"),
    lexicon: createWordChecker(["CAT"]),
  });
  assert.equal(first.ok, true);
  assert.equal(first.state.status, "playing");
  assert.equal(first.state.scorelessTurns, 1);

  const second = applyAction({
    state: first.state,
    action: actionFor(first.state, 1, "pass"),
    lexicon: createWordChecker(["CAT"]),
  });
  assert.equal(second.ok, true);
  assert.equal(second.state.status, "finished");
  assert.equal(second.state.result.reason, "scoreless-turns");
  assert.deepEqual(
    second.state.result.scores,
    Object.fromEntries(
      second.state.players.map((player) => [
        player.id,
        -rackValue(player.rack),
      ]),
    ),
  );
  assert.equal(second.events.gameOver, true);
  totalTiles(second.state);

  const afterGame = applyAction({
    state: second.state,
    action: actionFor(second.state, 0, "pass"),
    lexicon: createWordChecker(["CAT"]),
  });
  assert.equal(afterGame.ok, false);
  assert.equal(afterGame.code, SCRAMBLE_ERROR.GAME_OVER);
});

test("usar a última peça com o saco vazio encerra e transfere o rack", () => {
  const base = createGame({ players, seed: "engine-rack-empty" });
  const cTile = tileFor(base.bag, "C");
  const aTile = tileFor(base.bag, "A");
  const bTile = tileFor(base.bag, "B");
  const board = createEmptyBoard();
  board[7][7] = toPlacedTile(cTile);

  const state = {
    ...base,
    board,
    bag: [],
    players: [
      { ...base.players[0], rack: [aTile], score: 0 },
      { ...base.players[1], rack: [bTile], score: 0 },
    ],
    currentPlayerIndex: 0,
    turnNumber: 1,
    scorelessTurns: 0,
  };

  const result = applyAction({
    state,
    action: {
      type: "play",
      playerId: "p1",
      turnNumber: 1,
      placements: [{ row: 7, col: 8, tile: toPlacedTile(aTile) }],
    },
    lexicon: createWordChecker(["CA"]),
  });

  assert.equal(result.ok, true);
  assert.equal(result.state.status, "finished");
  assert.equal(result.state.result.reason, "rack-empty");
  assert.equal(result.state.result.finisherId, "p1");
  assert.equal(result.state.result.scores.p1, 7);
  assert.equal(result.state.result.scores.p2, -3);
  assert.deepEqual(result.state.result.winnerIds, ["p1"]);
  assert.equal(result.state.players[0].score, 7);
  assert.equal(result.state.players[1].score, -3);
  assert.equal(result.events.gameOver, true);
});

test("uma jogada que pontua zera o contador de turnos sem pontuar", () => {
  const base = createGame({ players, seed: "engine-scoreless-reset" });
  const passed = applyAction({
    state: base,
    action: actionFor(base, 0, "pass"),
    lexicon: createWordChecker(["HELLO"]),
  });
  assert.equal(passed.ok, true);
  assert.equal(passed.state.scorelessTurns, 1);

  const backToFirst = applyAction({
    state: passed.state,
    action: actionFor(passed.state, 1, "pass"),
    lexicon: createWordChecker(["HELLO"]),
  });
  assert.equal(backToFirst.ok, true);
  assert.equal(backToFirst.state.scorelessTurns, 2);

  const ready = setRack(backToFirst.state, 0, ["H", "E", "L", "L", "O"]);
  const played = applyAction({
    state: ready,
    action: actionFor(ready, 0, "play", {
      placements: placementsFor(ready, 0, [
        ["H", 7, 5],
        ["E", 7, 6],
        ["L", 7, 7],
        ["L", 7, 8],
        ["O", 7, 9],
      ]),
    }),
    lexicon: createWordChecker(["HELLO"]),
  });

  assert.equal(played.ok, true);
  assert.equal(played.state.scorelessTurns, 0);
  assert.equal(played.state.players[0].score, 16);
});

test("quatro jogadores alternam na ordem e aceitam bots", () => {
  const state = createGame({ players: fourPlayers, seed: "engine-four-turns" });
  const first = applyAction({
    state,
    action: actionFor(state, 0, "pass"),
    lexicon: createWordChecker(["CAT"]),
  });
  assert.equal(first.state.currentPlayerIndex, 1);
  assert.equal(first.state.players[1].kind, "bot");

  const second = applyAction({
    state: first.state,
    action: actionFor(first.state, 1, "pass"),
    lexicon: createWordChecker(["CAT"]),
  });
  assert.equal(second.state.currentPlayerIndex, 2);

  const third = applyAction({
    state: second.state,
    action: actionFor(second.state, 2, "pass"),
    lexicon: createWordChecker(["CAT"]),
  });
  assert.equal(third.state.currentPlayerIndex, 3);
  assert.equal(third.state.turnNumber, 4);
  assert.equal(third.state.status, "playing");
  totalTiles(third.state);
});
