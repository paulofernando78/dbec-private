import { MAX_PLAYERS, MIN_PLAYERS, turnSecondsForLevel } from "./constants.mjs";
import { refillRack } from "./rack.mjs";

export const ROOM_STATUS = Object.freeze({
  LOBBY: "lobby",
  PLAYING: "playing",
  FINISHED: "finished",
});

export const ROOM_BOT_LEVELS = Object.freeze(["easy", "medium", "hard"]);

export const normalizeRoomBotLevel = (value) =>
  ROOM_BOT_LEVELS.includes(value) ? value : "medium";

export const findSeat = (room, playerId) =>
  room.seats.find((seat) => seat.id === playerId) ?? null;

export const botCountOf = (room) =>
  room.seats.filter((seat) => seat.kind === "bot").length;

const botLevelFor = (room, seat) =>
  seat.kind === "bot"
    ? seat.botLevel ?? room.botLevel
    : "medium";

const createBotSeat = (index, botLevel) => ({
  id: `bot:${index}`,
  name: `Bot ${index}`,
  kind: "bot",
  botLevel,
  connected: true,
});

export const createLobbyRoom = ({
  host,
  botCount = 0,
  botLevel = "medium",
  maxPlayers = MAX_PLAYERS,
}) => {
  if (!host || typeof host.id !== "string" || typeof host.name !== "string") {
    throw new TypeError("Scrabble: o criador da sala é inválido.");
  }
  if (maxPlayers < MIN_PLAYERS || maxPlayers > MAX_PLAYERS) {
    throw new RangeError("Scrabble: limite de jogadores inválido.");
  }

  const humans = [
    { id: host.id, name: host.name, kind: "human", connected: true },
  ];
  const maxBots = maxPlayers - humans.length;
  const normalizedBots = Number.isInteger(botCount)
    ? Math.max(0, Math.min(maxBots, botCount))
    : 0;
  const level = normalizeRoomBotLevel(botLevel);

  return {
    status: ROOM_STATUS.LOBBY,
    hostId: host.id,
    maxPlayers,
    botLevel: level,
    turnSeconds: turnSecondsForLevel(level),
    seats: [
      ...humans,
      ...Array.from({ length: normalizedBots }, (_, index) =>
        createBotSeat(index + 1, level),
      ),
    ],
    game: null,
  };
};

export const addHumanSeat = (room, player) => {
  const existing = findSeat(room, player.id);

  if (existing) {
    return {
      ok: true,
      room: {
        ...room,
        seats: room.seats.map((seat) =>
          seat.id === player.id
            ? {
                ...seat,
                name: player.name,
                connected: true,
              }
            : seat,
        ),
      },
    };
  }

  if (room.status === ROOM_STATUS.FINISHED) {
    return { ok: false, code: "GAME_ALREADY_FINISHED" };
  }

  if (room.seats.length >= room.maxPlayers) {
    return { ok: false, code: "ROOM_FULL" };
  }

  if (room.status === ROOM_STATUS.PLAYING) {
    if (!room.game || room.game.status !== "playing") {
      return { ok: false, code: "GAME_ALREADY_FINISHED" };
    }
    if (room.game.bag.length === 0) {
      return { ok: false, code: "NO_TILES" };
    }

    const refill = refillRack([], room.game.bag);
    const seat = { id: player.id, name: player.name, kind: "human", connected: true };
    return {
      ok: true,
      room: {
        ...room,
        seats: [...room.seats, seat],
        game: {
          ...room.game,
          bag: refill.bag,
          players: [
            ...room.game.players,
            { id: player.id, name: player.name, kind: "human", rack: refill.rack, score: 0 },
          ],
        },
      },
    };
  }

  if (room.status !== ROOM_STATUS.LOBBY) {
    return { ok: false, code: "GAME_ALREADY_STARTED" };
  }

  return {
    ok: true,
    room: {
      ...room,
      seats: (() => {
        const seats = [...room.seats];
        const firstBotIndex = seats.findIndex((seat) => seat.kind === "bot");
        seats.splice(
          firstBotIndex < 0 ? seats.length : firstBotIndex,
          0,
          {
            id: player.id,
            name: player.name,
            kind: "human",
            connected: true,
          },
        );
        return seats;
      })(),
    },
  };
};

export const removeHumanSeat = (room, playerId) => {
  if (room.status !== ROOM_STATUS.LOBBY) {
    return { ok: false, code: "GAME_ALREADY_STARTED" };
  }
  if (playerId === room.hostId) {
    return { ok: false, code: "CANNOT_REMOVE_HOST" };
  }
  const seat = findSeat(room, playerId);
  if (!seat || seat.kind !== "human") {
    return { ok: false, code: "PLAYER_NOT_FOUND" };
  }

  return {
    ok: true,
    room: {
      ...room,
      seats: room.seats.filter((seat) => seat.id !== playerId),
    },
  };
};

export const configureBots = (room, botCount, botLevel) => {
  if (room.status !== ROOM_STATUS.LOBBY) {
    return { ok: false, code: "GAME_ALREADY_STARTED" };
  }

  const humans = room.seats.filter((seat) => seat.kind === "human");
  const maxBots = room.maxPlayers - humans.length;

  if (
    !Number.isInteger(botCount) ||
    botCount < 0 ||
    botCount > maxBots
  ) {
    return { ok: false, code: "INVALID_BOT_COUNT", maxBots };
  }

  const level = normalizeRoomBotLevel(botLevel);

  return {
    ok: true,
    room: {
      ...room,
      botLevel: level,
      turnSeconds: turnSecondsForLevel(level),
      seats: [
        ...humans,
        ...Array.from({ length: botCount }, (_, index) =>
          createBotSeat(index + 1, level),
        ),
      ],
    },
  };
};

export const canStartGame = (room) => {
  if (room.status !== ROOM_STATUS.LOBBY) return false;
  if (room.seats.length < MIN_PLAYERS) return false;

  const humans = room.seats.filter((seat) => seat.kind === "human");
  return (
    humans.length > 0 &&
    humans.every((seat) => seat.connected) &&
    room.seats.length <= room.maxPlayers
  );
};

export const seatPlayerSeeds = (room) =>
  room.seats.map((seat) => ({
    id: seat.id,
    name: seat.name,
    kind: seat.kind,
    ...(seat.kind === "bot"
      ? { botLevel: botLevelFor(room, seat) }
      : {}),
  }));

export const isBotControlled = (room, playerId) => {
  const seat = findSeat(room, playerId);
  if (!seat) return true;
  return seat.kind === "bot" || !seat.connected;
};

export const humanSeatCount = (room) =>
  room.seats.filter((seat) => seat.kind === "human").length;
