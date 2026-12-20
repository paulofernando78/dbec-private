import assert from "node:assert/strict";
import { test } from "node:test";

import {
  ROOM_STATUS,
  addHumanSeat,
  botCountOf,
  canStartGame,
  configureBots,
  createGame,
  createLobbyRoom,
  findSeat,
  humanSeatCount,
  isBotControlled,
  normalizeRoomBotLevel,
  removeHumanSeat,
  seatPlayerSeeds,
} from "./index.mjs";

const host = { id: "teacher:ana", name: "Ana" };

const human = (id, name) => ({ id, name });

test("a sala nasce no lobby com host e bots", () => {
  const room = createLobbyRoom({
    host,
    botCount: 2,
    botLevel: "hard",
  });

  assert.equal(room.status, ROOM_STATUS.LOBBY);
  assert.equal(room.hostId, host.id);
  assert.equal(room.maxPlayers, 4);
  assert.equal(room.botLevel, "hard");
  assert.equal(room.turnSeconds, 60);
  assert.equal(room.seats.length, 3);
  assert.equal(botCountOf(room), 2);
  assert.equal(humanSeatCount(room), 1);
  assert.equal(canStartGame(room), true);

  const bots = room.seats.filter((seat) => seat.kind === "bot");
  assert.deepEqual(
    bots.map((seat) => seat.id),
    ["bot:1", "bot:2"],
  );
  assert.equal(bots.every((seat) => seat.botLevel === "hard"), true);
  assert.equal(findSeat(room, "bot:2").name, "Bot 2");
});

test("a configuração de bots respeita o limite de humanos", () => {
  const room = createLobbyRoom({ host, botCount: 2 });
  const joined = addHumanSeat(room, human("student:bia", "Bia"));
  assert.equal(joined.ok, true);
  assert.equal(joined.room.seats.length, 4);

  const tooMany = configureBots(joined.room, 3, "easy");
  assert.equal(tooMany.ok, false);
  assert.equal(tooMany.code, "INVALID_BOT_COUNT");
  assert.equal(tooMany.maxBots, 2);

  const configured = configureBots(joined.room, 2, "easy");
  assert.equal(configured.ok, true);
  assert.equal(botCountOf(configured.room), 2);
  assert.equal(configured.room.botLevel, "easy");
  assert.equal(configured.room.turnSeconds, 120);
  assert.equal(
    configured.room.seats
      .filter((seat) => seat.kind === "bot")
      .every((seat) => seat.botLevel === "easy"),
    true,
  );
});

test("entrar, sair e sala cheia", () => {
  const room = createLobbyRoom({ host, botCount: 0 });
  const bia = addHumanSeat(room, human("student:bia", "Bia"));
  const caio = addHumanSeat(bia.room, human("student:caio", "Caio"));
  const dan = addHumanSeat(caio.room, human("student:dan", "Dan"));
  assert.equal(dan.ok, true);
  assert.equal(dan.room.seats.length, 4);

  const full = addHumanSeat(dan.room, human("student:eva", "Eva"));
  assert.equal(full.ok, false);
  assert.equal(full.code, "ROOM_FULL");

  const removed = removeHumanSeat(dan.room, "student:bia");
  assert.equal(removed.ok, true);
  assert.equal(findSeat(removed.room, "student:bia"), null);
  assert.equal(removeHumanSeat(dan.room, host.id).code, "CANNOT_REMOVE_HOST");
});

test("reconexão mantém o assento e novos jogadores podem entrar durante a partida", () => {
  const room = createLobbyRoom({ host, botCount: 1 });
  const joined = addHumanSeat(room, human("student:bia", "Bia"));
  const playing = {
    ...joined.room,
    status: ROOM_STATUS.PLAYING,
    game: createGame({ players: seatPlayerSeeds(joined.room), seed: 42 }),
  };

  const rejoined = addHumanSeat(playing, human("student:bia", "Bia"));
  assert.equal(rejoined.ok, true);
  assert.equal(rejoined.room.seats.length, 3);
  assert.equal(findSeat(rejoined.room, "student:bia").connected, true);

  const late = addHumanSeat(playing, human("student:caio", "Caio"));
  assert.equal(late.ok, true);
  assert.equal(late.room.seats.length, 4);
  assert.equal(late.room.game.players.at(-1).id, "student:caio");
  assert.equal(late.room.game.players.at(-1).rack.length, 7);
  assert.equal(late.room.game.bag.length, playing.game.bag.length - 7);
  assert.equal(late.room.game.currentPlayerIndex, playing.game.currentPlayerIndex);
});

test("jogador desconectado passa a ser controlado pelo bot", () => {
  const room = createLobbyRoom({ host, botCount: 1 });
  const joined = addHumanSeat(room, human("student:bia", "Bia"));
  const disconnected = {
    ...joined.room,
    status: ROOM_STATUS.PLAYING,
    seats: joined.room.seats.map((seat) =>
      seat.id === "student:bia" ? { ...seat, connected: false } : seat,
    ),
  };

  assert.equal(isBotControlled(disconnected, "student:bia"), true);
  assert.equal(isBotControlled(disconnected, host.id), false);
  assert.equal(isBotControlled(disconnected, "bot:1"), true);

  const notReady = createLobbyRoom({ host, botCount: 1 });
  notReady.seats[0].connected = false;
  assert.equal(canStartGame(notReady), false);
});

test("as seeds de jogadores preservam a ordem e o tipo", () => {
  const room = createLobbyRoom({
    host,
    botCount: 1,
    botLevel: "easy",
  });
  const joined = addHumanSeat(room, human("student:bia", "Bia"));
  const seeds = seatPlayerSeeds(joined.room);

  assert.deepEqual(
    seeds.map((seed) => seed.id),
    [host.id, "student:bia", "bot:1"],
  );
  assert.equal(seeds[0].kind, "human");
  assert.equal(seeds[2].kind, "bot");
  assert.equal(seeds[2].botLevel, "easy");
});

test("normaliza nível de bot e valida limite de jogadores", () => {
  assert.equal(normalizeRoomBotLevel("hard"), "hard");
  assert.equal(normalizeRoomBotLevel("nope"), "medium");
  assert.throws(
    () => createLobbyRoom({ host, maxPlayers: 1 }),
    RangeError,
  );
  assert.throws(
    () => createLobbyRoom({ host, maxPlayers: 5 }),
    RangeError,
  );
});
