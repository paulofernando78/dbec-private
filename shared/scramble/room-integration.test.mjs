import assert from "node:assert/strict";
import { test } from "node:test";

import { toPlacedTile } from "../../shared/scramble/index.mjs";
import { ScrambleRoom } from "../../workers/notes-realtime/src/scramble-room.js";

const createState = () => {
  const storage = new Map();
  const sockets = [];
  let alarmAt = null;

  return {
    storage,
    sockets,
    getAlarm: () => alarmAt,
    state: {
      storage: {
        get: async (key) => storage.get(key) ?? null,
        put: async (key, value) => storage.set(key, value),
        delete: async (key) => storage.delete(key),
        setAlarm: async (time) => {
          alarmAt = time;
        },
        deleteAlarm: async () => {
          alarmAt = null;
        },
        getAlarm: async () => alarmAt,
      },
      getWebSockets: () => sockets,
      acceptWebSocket: (socket) => sockets.push(socket),
    },
  };
};

const createRequest = () =>
  new Request("https://scramble.internal/create", {
    method: "POST",
    headers: {
      "X-DBEC-Player-Id": "teacher:host",
      "X-DBEC-Player-Name": "Host",
      "X-DBEC-Role": "teacher",
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ botCount: 1, botLevel: "medium" }),
  });

const createSocket = (playerId, messages) => ({
  playerId,
  deserializeAttachment() {
    return { playerId: this.playerId };
  },
  send(data) {
    messages.push(JSON.parse(data));
  },
  close() {},
});

test("a sala cria, configura bots, inicia e roda turnos automáticos", async () => {
  const { state, storage, sockets } = createState();
  const room = new ScrambleRoom(state);

  const created = await room.fetch(createRequest());
  assert.equal(created.status, 200);

  const lobby = await room.getRoom();
  assert.equal(lobby.status, "lobby");
  assert.equal(lobby.seats.length, 2);
  assert.equal(lobby.seats[1].kind, "bot");

  const messages = [];
  const hostSocket = createSocket("teacher:host", messages);
  sockets.push(hostSocket);

  await room.webSocketMessage(
    hostSocket,
    JSON.stringify({
      type: "room:configure",
      botCount: 2,
      botLevel: "hard",
    }),
  );

  const configured = await room.getRoom();
  assert.equal(configured.seats.length, 3);
  assert.equal(
    configured.seats.filter((seat) => seat.kind === "bot").length,
    2,
  );
  assert.equal(configured.botLevel, "hard");

  await room.webSocketMessage(
    hostSocket,
    JSON.stringify({ type: "game:start" }),
  );

  const started = await room.getRoom();
  assert.equal(started.status, "playing");
  assert.equal(started.game.players.length, 3);
  assert.equal(started.game.players[0].rack.length, 7);
  assert.equal(started.game.players[1].kind, "bot");
  assert.equal(started.game.players[2].kind, "bot");

  const view = room.viewFor(started, "teacher:host");
  assert.equal(view.game.myRack.length, 7);
  assert.equal(view.players.length, 3);
  assert.equal(view.players[0].id, "teacher:host");
  assert.equal(view.players[0].rackCount, 7);
  assert.equal(typeof view.game.board, "object");

  const cTile = Object.freeze({
    id: "test-C",
    letter: "C",
    value: 3,
    isBlank: false,
  });
  const aTile = Object.freeze({
    id: "test-A",
    letter: "A",
    value: 1,
    isBlank: false,
  });
  const tTile = Object.freeze({
    id: "test-T",
    letter: "T",
    value: 1,
    isBlank: false,
  });
  const preparedGame = {
    ...started.game,
    players: started.game.players.map((player, index) =>
      index === 0
        ? { ...player, rack: [cTile, aTile, tTile] }
        : player,
    ),
  };
  await room.saveRoom({ ...started, game: preparedGame });

  const turn = preparedGame.turnNumber;
  await room.webSocketMessage(
    hostSocket,
    JSON.stringify({
      type: "play",
      turnNumber: turn,
      placements: [
        { row: 7, col: 6, tile: toPlacedTile(cTile) },
        { row: 7, col: 7, tile: toPlacedTile(aTile) },
        { row: 7, col: 8, tile: toPlacedTile(tTile) },
      ],
    }),
  );

  const afterPlay = await room.getRoom();
  const afterPlayTurn = afterPlay.game.turnNumber;
  assert.equal(afterPlay.status, "playing");
  assert.equal(afterPlay.game.board[7][6].letter, "C");
  assert.equal(afterPlay.game.board[7][7].letter, "A");
  assert.equal(afterPlay.game.board[7][8].letter, "T");
  assert.equal(afterPlay.game.players[0].score > 0, true);
  assert.equal(afterPlay.game.currentPlayerIndex, 0);
  assert.equal(
    messages.filter((message) => message.type === "error").length,
    0,
  );

  await room.webSocketMessage(
    hostSocket,
    JSON.stringify({
      type: "pass",
      turnNumber: afterPlayTurn,
    }),
  );

  const after = await room.getRoom();
  assert.equal(after.status, "playing");
  assert.equal(after.game.currentPlayerIndex, 0);
  assert.equal(after.game.turnNumber > afterPlayTurn, true);
  assert.equal(after.game.moveLog.length >= 1, true);
  assert.equal(
    messages.filter((message) => message.type === "error").length,
    0,
  );
  assert.equal(storage.has("room"), true);
});

test("um reload agenda o turno automático em vez de jogar na hora", async () => {
  const { state, sockets, getAlarm } = createState();
  const room = new ScrambleRoom(state);
  await room.fetch(createRequest());

  const messages = [];
  const hostSocket = createSocket("teacher:host", messages);
  sockets.push(hostSocket);

  await room.webSocketMessage(
    hostSocket,
    JSON.stringify({ type: "game:start" }),
  );

  const started = await room.getRoom();
  assert.equal(started.status, "playing");
  assert.equal(started.game.turnNumber, 1);
  assert.equal(started.game.moveLog.length, 0);

  // Reload: o WebSocket fecha sem o jogador ter jogado.
  await room.webSocketClose(hostSocket, 1006, "reload");

  const afterReload = await room.getRoom();
  assert.equal(afterReload.game.turnNumber, 1);
  assert.equal(afterReload.game.moveLog.length, 0);
  assert.ok(getAlarm() > Date.now());

  // Passada a carência sem reconexão, o turno automático roda.
  await room.saveRoom({ ...afterReload, graceEndsAt: Date.now() - 1 });
  await room.alarm();

  const afterAlarm = await room.getRoom();
  assert.equal(afterAlarm.status, "playing");
  assert.equal(afterAlarm.game.turnNumber, 3);
});

test("o tempo do turno passa a vez sem jogar pelo humano", async () => {
  const { state, sockets } = createState();
  const room = new ScrambleRoom(state);
  await room.fetch(createRequest());

  const messages = [];
  const hostSocket = createSocket("teacher:host", messages);
  sockets.push(hostSocket);

  await room.webSocketMessage(
    hostSocket,
    JSON.stringify({ type: "game:start" }),
  );

  const started = await room.getRoom();
  assert.equal(started.game.turnNumber, 1);
  assert.ok(started.turnEndsAt > Date.now());
  assert.equal(started.turnSeconds, 90);

  // Simula o alarme disparando depois do tempo do turno.
  await room.saveRoom({ ...started, turnEndsAt: Date.now() - 1 });
  await room.alarm();

  const after = await room.getRoom();
  assert.equal(after.status, "playing");
  assert.equal(after.game.moveLog[0]?.type, "pass");
  assert.equal(after.game.moveLog[0]?.playerId, "teacher:host");
  // O bot joga e o turno volta para o host, com um novo relógio.
  assert.equal(after.game.turnNumber, 3);
  assert.ok(after.turnEndsAt > Date.now());
});

test("uma reconexão dentro da carência impede a jogada automática", async () => {
  const { state, sockets } = createState();
  const room = new ScrambleRoom(state);
  await room.fetch(createRequest());

  const messages = [];
  const hostSocket = createSocket("teacher:host", messages);
  sockets.push(hostSocket);

  await room.webSocketMessage(
    hostSocket,
    JSON.stringify({ type: "game:start" }),
  );
  await room.webSocketClose(hostSocket, 1006, "reload");

  // O jogador voltou antes de a carência terminar.
  const afterReload = await room.getRoom();
  await room.saveRoom({
    ...afterReload,
    seats: afterReload.seats.map((seat) =>
      seat.id === "teacher:host" ? { ...seat, connected: true } : seat,
    ),
  });

  await room.alarm();

  const afterAlarm = await room.getRoom();
  assert.equal(afterAlarm.status, "playing");
  assert.equal(afterAlarm.game.turnNumber, 1);
  assert.equal(afterAlarm.game.moveLog.length, 0);
});

test("um humano desconectado joga no máximo um turno por rodada automática", async () => {
  const { state, sockets } = createState();
  const room = new ScrambleRoom(state);
  await room.fetch(createRequest());

  const messages = [];
  const hostSocket = createSocket("teacher:host", messages);
  sockets.push(hostSocket);

  await room.webSocketMessage(
    hostSocket,
    JSON.stringify({ type: "game:start" }),
  );

  const started = await room.getRoom();
  assert.equal(started.status, "playing");
  assert.equal(started.game.currentPlayerIndex, 0);
  assert.equal(started.game.turnNumber, 1);

  const disconnected = {
    ...started,
    seats: started.seats.map((seat) =>
      seat.id === "teacher:host" ? { ...seat, connected: false } : seat,
    ),
  };

  await room.runBotTurns(disconnected);

  // O host desconectado joga uma vez, o bot joga, e o loop para quando o
  // turno volta para o host em vez de continuar enchendo o tabuleiro.
  assert.equal(disconnected.game.currentPlayerIndex, 0);
  assert.equal(disconnected.game.turnNumber, 3);
  assert.equal(disconnected.status, "playing");
});
