import { chooseBotAction } from "../../../shared/scrabble/bot.mjs";
import { MAX_PLAYERS, turnSecondsForLevel } from "../../../shared/scrabble/constants.mjs";
import {
  applyAction,
  createGame,
} from "../../../shared/scrabble/engine.mjs";
import {
  ROOM_STATUS,
  addHumanSeat,
  canStartGame,
  configureBots,
  createLobbyRoom,
  findSeat,
  isBotControlled,
  seatPlayerSeeds,
} from "../../../shared/scrabble/room.mjs";
import { createStandardWordIndex } from "../../../shared/scrabble/standard-lexicon.mjs";

const MAX_AUTOMATED_TURNS = 24;
// Um reload (ou uma queda curta de rede) fecha o WebSocket por alguns segundos.
// Sem carência, o turno automático jogava pelo humano antes de ele reconectar.
const DISCONNECTED_HUMAN_GRACE_MS = 30_000;

let wordIndex = null;
const getWordIndex = () => {
  if (!wordIndex) wordIndex = createStandardWordIndex();
  return wordIndex;
};

const playerFromRequest = (request) => ({
  id: request.headers.get("X-DBEC-Player-Id"),
  name: request.headers.get("X-DBEC-Player-Name"),
  role: request.headers.get("X-DBEC-Role"),
});

const validPlayer = (player) =>
  Boolean(
    player.id &&
      player.name &&
      ["teacher", "student"].includes(player.role),
  );

export class ScrabbleRoom {
  constructor(state) {
    this.state = state;
    this.botRunning = false;
  }

  async getRoom() {
    return (await this.state.storage.get("room")) ?? null;
  }

  async saveRoom(room) {
    await this.state.storage.put("room", room);
  }

  async fetch(request) {
    const url = new URL(request.url);
    const player = playerFromRequest(request);

    if (request.method === "POST" && url.pathname === "/create") {
      if (!validPlayer(player)) {
        return Response.json({ error: "Unauthorized." }, { status: 401 });
      }

      const existing = await this.getRoom();
      if (existing) {
        return Response.json(
          { error: "Room code already in use." },
          { status: 409 },
        );
      }

      const body = await request.json().catch(() => ({}));
      const room = createLobbyRoom({
        host: { id: player.id, name: player.name },
        botCount: body.botCount,
        botLevel: body.botLevel,
        maxPlayers: MAX_PLAYERS,
      });
      room.createdAt = Date.now();
      room.updatedAt = room.createdAt;
      await this.saveRoom(room);

      return Response.json({ ok: true });
    }

    if (request.headers.get("Upgrade") !== "websocket") {
      return new Response("WebSocket upgrade required.", { status: 426 });
    }
    if (!validPlayer(player)) {
      return new Response("Unauthorized.", { status: 401 });
    }

    let room = await this.getRoom();
    if (!room) return new Response("Room not found.", { status: 404 });

    const joined = addHumanSeat(room, {
      id: player.id,
      name: player.name,
    });
    if (!joined.ok) {
      const status = joined.code === "ROOM_FULL" ? 409 : 409;
      return new Response("Unable to join the room.", { status });
    }
    room = joined.room;
    room.updatedAt = Date.now();

    // Voltou dentro da carência: o turno não deve ser jogado pelo bot.
    const currentPlayer = room.game?.players[room.game.currentPlayerIndex];
    if (currentPlayer?.id === player.id) room.graceEndsAt = null;

    await this.saveRoom(room);
    await this.scheduleAlarm(room);

    const pair = new WebSocketPair();
    const [client, server] = Object.values(pair);
    this.state.acceptWebSocket(server);
    server.serializeAttachment({ playerId: player.id });
    await this.broadcast(room);
    return new Response(null, { status: 101, webSocket: client });
  }

  viewFor(room, playerId) {
    const game = room.game;
    const viewer = game?.players.find((player) => player.id === playerId);
    const currentPlayerId = game
      ? game.players[game.currentPlayerIndex]?.id ?? null
      : null;

    return {
      type: "room:state",
      status: room.status,
      hostId: room.hostId,
      maxPlayers: room.maxPlayers,
      botCount: room.seats.filter((seat) => seat.kind === "bot").length,
      botLevel: room.botLevel,
      turnSeconds:
        room.turnSeconds ?? turnSecondsForLevel(room.botLevel),
      // O relógio do servidor evita que um navegador adiantado/atrasado mostre
      // um countdown diferente dos outros jogadores.
      now: Date.now(),
      players: room.seats.map((seat) => {
        const gamePlayer = game?.players.find(
          (player) => player.id === seat.id,
        );

        return {
          id: seat.id,
          name: seat.name,
          kind: seat.kind,
          connected:
            seat.kind === "bot" ? true : Boolean(seat.connected),
          ...(seat.kind === "bot"
            ? { botLevel: seat.botLevel ?? room.botLevel }
            : {}),
          score: gamePlayer?.score ?? 0,
          rackCount: gamePlayer?.rack.length ?? 0,
          isCurrent: currentPlayerId === seat.id,
        };
      }),
      game: game
        ? {
            status: game.status,
            board: game.board,
            bagCount: game.bag.length,
            currentPlayerId,
            turnNumber: game.turnNumber,
            scorelessTurns: game.scorelessTurns,
            maxScorelessTurns: game.maxScorelessTurns,
            turnEndsAt: room.turnEndsAt ?? null,
            myRack: viewer?.rack ?? [],
            moveLog: game.moveLog,
            lastMove: game.moveLog.at(-1) ?? null,
            result: game.result,
          }
        : null,
    };
  }

  async broadcast(room) {
    for (const socket of this.state.getWebSockets()) {
      const { playerId } = socket.deserializeAttachment() ?? {};
      try {
        socket.send(JSON.stringify(this.viewFor(room, playerId)));
      } catch {}
    }
  }

  startGame(room) {
    const [seed] = crypto.getRandomValues(new Uint32Array(1));
    room.turnSeconds =
      room.turnSeconds ?? turnSecondsForLevel(room.botLevel);
    room.game = createGame({
      players: seatPlayerSeeds(room),
      seed,
    });
    room.status = ROOM_STATUS.PLAYING;
    room.graceEndsAt = null;
    room.turnEndsAt = null;
    room.updatedAt = Date.now();
  }

  currentPlayer(room) {
    return room.game?.players[room.game.currentPlayerIndex] ?? null;
  }

  // Só turno de humano tem relógio: o bot joga na hora que a vez chega nele.
  scheduleTurnDeadline(room) {
    const player =
      room.game?.status === "playing" ? this.currentPlayer(room) : null;
    const seat = player ? findSeat(room, player.id) : null;
    room.turnEndsAt =
      player && seat?.kind === "human"
        ? Date.now() + room.turnSeconds * 1000
        : null;
  }

  // Há dois relógios: o turno e a carência de um humano desconectado. O
  // Durable Object tem um alarme só, então agendamos o que vence primeiro.
  async scheduleAlarm(room) {
    const due =
      room.status === ROOM_STATUS.PLAYING
        ? Math.min(
            room.turnEndsAt ?? Number.POSITIVE_INFINITY,
            room.graceEndsAt ?? Number.POSITIVE_INFINITY,
          )
        : Number.POSITIVE_INFINITY;

    if (Number.isFinite(due)) {
      await this.state.storage.setAlarm(due);
    } else {
      await this.state.storage.deleteAlarm();
    }
  }

  async alarm() {
    const room = await this.getRoom();
    if (!room || room.status !== ROOM_STATUS.PLAYING || !room.game) return;

    const now = Date.now();
    let changed = false;

    // Carência de um humano desconectado: joga uma vez por ele para o jogo não
    // travar. Se ele reconectou, o turno não é tocado.
    if (room.graceEndsAt && room.graceEndsAt <= now) {
      room.graceEndsAt = null;
      const player = this.currentPlayer(room);
      const seat = player ? findSeat(room, player.id) : null;

      if (player && seat?.kind === "human" && !seat.connected) {
        await this.runBotTurns(room);
        changed = true;
      }
    }

    // Tempo do turno esgotado: passa a vez, sem jogar pelo humano.
    if (
      room.game.status === "playing" &&
      room.turnEndsAt &&
      room.turnEndsAt <= now
    ) {
      const player = this.currentPlayer(room);
      const seat = player ? findSeat(room, player.id) : null;

      if (player && seat?.kind === "human") {
        const result = applyAction({
          state: room.game,
          action: {
            type: "pass",
            playerId: player.id,
            turnNumber: room.game.turnNumber,
          },
          lexicon: getWordIndex(),
        });

        if (result.ok) {
          room.game = result.state;
          if (result.state.status === "finished") {
            room.status = ROOM_STATUS.FINISHED;
          }
        }
      }

      room.turnEndsAt = null;
      await this.runBotTurns(room);
      changed = true;
    }

    room.updatedAt = Date.now();
    await this.saveRoom(room);
    await this.scheduleAlarm(room);
    if (changed) await this.broadcast(room);
  }

  async runBotTurns(room) {
    if (this.botRunning) return;
    this.botRunning = true;

    try {
      await this.runBotTurnsUnlocked(room);
    } finally {
      this.botRunning = false;
    }
  }

  async runBotTurnsUnlocked(room) {
    let turns = 0;
    // Um humano desconectado joga uma vez para o jogo não travar; se o turno
    // voltar para ele, esperamos a reconexão em vez de encher o tabuleiro.
    const autoPlayedHumans = new Set();

    while (
      room.status === ROOM_STATUS.PLAYING &&
      room.game &&
      turns < MAX_AUTOMATED_TURNS
    ) {
      const player = room.game.players[room.game.currentPlayerIndex];
      if (!player || !isBotControlled(room, player.id)) break;

      const seat = findSeat(room, player.id);
      const isDisconnectedHuman =
        seat?.kind === "human" && !seat.connected;

      if (isDisconnectedHuman) {
        if (autoPlayedHumans.has(player.id)) break;
        autoPlayedHumans.add(player.id);
      }

      const level =
        seat?.kind === "bot"
          ? seat.botLevel ?? room.botLevel
          : "medium";

      const choice = chooseBotAction({
        state: room.game,
        wordIndex: getWordIndex(),
        level,
        maxCandidates: 400,
        maxNodes: 80000,
      });

      if (!choice) break;

      const result = applyAction({
        state: room.game,
        action: choice.action,
        lexicon: getWordIndex(),
      });

      if (!result.ok) {
        const pass = applyAction({
          state: room.game,
          action: {
            type: "pass",
            playerId: player.id,
            turnNumber: room.game.turnNumber,
          },
          lexicon: getWordIndex(),
        });
        if (!pass.ok) break;
        room.game = pass.state;
      } else {
        room.game = result.state;
      }

      if (room.game.status === "finished") {
        room.status = ROOM_STATUS.FINISHED;
        break;
      }

      turns += 1;
    }

    this.scheduleTurnDeadline(room);
    room.updatedAt = Date.now();
  }

  async handleGameAction(room, playerId, message) {
    if (room.status !== ROOM_STATUS.PLAYING || !room.game) {
      throw new Error("The game is not running.");
    }

    const action = {
      type: message.type,
      playerId,
      turnNumber: message.turnNumber,
    };

    if (message.type === "play") action.placements = message.placements;
    if (message.type === "exchange") action.tileIds = message.tileIds;

    const result = applyAction({
      state: room.game,
      action,
      lexicon: getWordIndex(),
    });

    if (!result.ok) throw new Error(result.message);

    room.game = result.state;
    if (result.state.status === "finished") {
      room.status = ROOM_STATUS.FINISHED;
    }

    await this.runBotTurns(room);
    room.updatedAt = Date.now();
    await this.saveRoom(room);
    await this.scheduleAlarm(room);
    await this.broadcast(room);
  }

  sendToPlayer(playerId, message) {
    for (const socket of this.state.getWebSockets()) {
      if (socket.deserializeAttachment()?.playerId !== playerId) continue;
      try {
        socket.send(JSON.stringify(message));
        socket.close(1000, "Removed by host");
      } catch {}
    }
  }

  // O host pode retirar qualquer assento (humano ou bot), inclusive com a
  // partida em andamento. As peças do rack removido voltam para o saco e, se
  // sobrar um único jogador, a partida termina com ele como vencedor.
  removePlayer(room, targetPlayerId) {
    if (targetPlayerId === room.hostId) {
      return { ok: false, code: "CANNOT_REMOVE_HOST" };
    }
    if (!findSeat(room, targetPlayerId)) {
      return { ok: false, code: "PLAYER_NOT_FOUND" };
    }

    const seats = room.seats.filter((seat) => seat.id !== targetPlayerId);
    let game = room.game;
    let status = room.status;

    if (game) {
      const index = game.players.findIndex(
        (player) => player.id === targetPlayerId,
      );

      if (index >= 0) {
        const removed = game.players[index];
        const players = game.players.filter(
          (player) => player.id !== targetPlayerId,
        );
        const wasCurrent = index === game.currentPlayerIndex;
        let currentPlayerIndex = game.currentPlayerIndex;

        if (index < currentPlayerIndex) currentPlayerIndex -= 1;
        if (wasCurrent && players.length) {
          currentPlayerIndex = index % players.length;
        }

        game = {
          ...game,
          players,
          bag: [...game.bag, ...removed.rack],
          currentPlayerIndex,
          turnNumber: game.turnNumber + (wasCurrent ? 1 : 0),
        };

        if (players.length < 2) {
          game = {
            ...game,
            status: "finished",
            result: {
              reason: "forfeit",
              winnerIds: players.map((player) => player.id),
              scores: Object.fromEntries(
                players.map((player) => [player.id, player.score]),
              ),
            },
          };
          status = ROOM_STATUS.FINISHED;
        }
      }
    }

    return { ok: true, room: { ...room, seats, game, status } };
  }

  async webSocketMessage(socket, rawMessage) {
    const { playerId } = socket.deserializeAttachment() ?? {};
    let room = await this.getRoom();
    if (!room || !playerId) return;

    try {
      const message = JSON.parse(rawMessage);

      if (message.type === "room:configure") {
        if (playerId !== room.hostId) {
          throw new Error("Only the host can change the room settings.");
        }
        const configured = configureBots(
          room,
          message.botCount,
          message.botLevel,
        );
        if (!configured.ok) {
          throw new Error(
            configured.code === "INVALID_BOT_COUNT"
              ? `This room allows at most ${configured.maxBots} bots.`
              : "The room is no longer in the lobby.",
          );
        }
        room = configured.room;
      } else if (message.type === "game:start") {
        if (playerId !== room.hostId) {
          throw new Error("Only the host can start the game.");
        }
        if (!canStartGame(room)) {
          throw new Error(
            "At least two connected players are required to start.",
          );
        }
        this.startGame(room);
        await this.runBotTurns(room);
      } else if (message.type === "game:restart") {
        if (playerId !== room.hostId) {
          throw new Error("Only the host can restart the game.");
        }
        if (room.status !== ROOM_STATUS.FINISHED) {
          throw new Error("The game is not finished.");
        }
        this.startGame(room);
        await this.runBotTurns(room);
      } else if (message.type === "player:remove") {
        if (playerId !== room.hostId) {
          throw new Error("Only the host can remove players.");
        }
        if (typeof message.playerId !== "string") {
          throw new Error("That player cannot be removed.");
        }
        const removed = this.removePlayer(room, message.playerId);
        if (!removed.ok) {
          throw new Error("That player cannot be removed.");
        }
        room = removed.room;
        this.sendToPlayer(message.playerId, {
          type: "player:removed",
          message: "You were removed from the room by the host.",
        });
        await this.runBotTurns(room);
      } else if (
        message.type === "play" ||
        message.type === "exchange" ||
        message.type === "pass"
      ) {
        await this.handleGameAction(room, playerId, message);
        return;
      } else {
        throw new Error("Unknown action.");
      }

      room.updatedAt = Date.now();
      await this.saveRoom(room);
      await this.scheduleAlarm(room);
      await this.broadcast(room);
    } catch (error) {
      try {
        socket.send(
          JSON.stringify({
            type: "error",
            error:
              error instanceof Error ? error.message : "Invalid action.",
          }),
        );
      } catch {}
    }
  }

  async closeRoom(room, socket, code, reason) {
    const hostName =
      room.seats.find((seat) => seat.id === room.hostId)?.name ??
      "The room creator";
    const message = JSON.stringify({
      type: "room:closed",
      hostName,
      message: `${hostName} closed the room.`,
    });

    for (const peer of this.state.getWebSockets()) {
      if (peer === socket) continue;
      try {
        peer.send(message);
        peer.close(1000, "Host closed the room");
      } catch {}
    }

    await this.state.storage.delete("room");
    socket.close(code, reason);
  }

  async webSocketClose(socket, code, reason) {
    const { playerId } = socket.deserializeAttachment() ?? {};
    let room = await this.getRoom();
    if (!room || !playerId) {
      socket.close(code, reason);
      return;
    }

    const seat = findSeat(room, playerId);
    if (!seat) {
      socket.close(code, reason);
      return;
    }

    const stillConnected = this.state
      .getWebSockets()
      .some(
        (peer) =>
          peer !== socket &&
          peer.deserializeAttachment()?.playerId === playerId,
      );
    if (stillConnected) {
      socket.close(code, reason);
      return;
    }

    const wasHost = playerId === room.hostId;
    const nextHost = room.seats.find(
      (candidate) =>
        candidate.kind === "human" &&
        candidate.connected &&
        candidate.id !== playerId,
    );

    if (wasHost && room.status === ROOM_STATUS.LOBBY) {
      await this.closeRoom(room, socket, code, reason);
      return;
    }

    if (wasHost && nextHost) room.hostId = nextHost.id;

    if (room.status === ROOM_STATUS.LOBBY) {
      const removed = removeHumanSeat(room, playerId);
      if (removed.ok) room = removed.room;
    } else {
      room = {
        ...room,
        seats: room.seats.map((candidate) =>
          candidate.id === playerId
            ? { ...candidate, connected: false }
            : candidate,
        ),
      };
    }

    room.updatedAt = Date.now();

    // Espera a reconexão: um reload não deve virar uma jogada automática.
    if (
      room.status === ROOM_STATUS.PLAYING &&
      room.game?.players[room.game.currentPlayerIndex]?.id === playerId
    ) {
      room.graceEndsAt = Date.now() + DISCONNECTED_HUMAN_GRACE_MS;
    }

    await this.saveRoom(room);
    await this.broadcast(room);
    await this.scheduleAlarm(room);

    socket.close(code, reason);
  }
}
