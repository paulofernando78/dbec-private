import themes from "../../../app/data/content/games/draw-and-guess/themes.json";
import { MAX_STROKE_POINTS } from "../../../shared/draw.mjs";

export { ScrabbleRoom } from "./scrabble-room.js";

export class NotesRoom {
  constructor(state) {
    this.state = state;
  }

  async fetch(request) {
    if (request.method === "POST" && new URL(request.url).pathname === "/calendar-changed") {
      for (const socket of this.state.getWebSockets()) {
        if (socket.deserializeAttachment()?.role !== "student") continue;
        try {
          socket.send(JSON.stringify({ type: "calendar:changed" }));
        } catch {
          // The student will reconcile with D1 on reconnect.
        }
      }
      return new Response(null, { status: 204 });
    }

    if (request.headers.get("Upgrade") !== "websocket") {
      return new Response("WebSocket upgrade required.", { status: 426 });
    }

    const role = request.headers.get("X-DBEC-Role");
    const studentId = request.headers.get("X-DBEC-Student-Id");
    const writerName = request.headers.get("X-DBEC-Writer-Name") || (role === "teacher" ? "Professor" : "Aluno");

    if (!studentId || (role !== "teacher" && role !== "student")) {
      return new Response("Unauthorized.", { status: 401 });
    }

    const pair = new WebSocketPair();
    const [client, server] = Object.values(pair);

    this.state.acceptWebSocket(server);
    server.serializeAttachment({ role, studentId, writerName });

    return new Response(null, { status: 101, webSocket: client });
  }

  async webSocketMessage(socket, rawMessage) {
    try {
      const message = JSON.parse(rawMessage);
      const attachment = socket.deserializeAttachment();
      if (message.type === "writer:update") {
        const update = JSON.stringify({
          type: "writer:update",
          name: attachment?.writerName,
          role: attachment?.role,
        });
        for (const connectedSocket of this.state.getWebSockets()) {
          if (connectedSocket === socket) continue;
          try {
            connectedSocket.send(update);
          } catch {
            // A closing socket must not prevent delivery to the others.
          }
        }
        return;
      }
      const canEditNote =
        attachment?.role === "teacher"
          ? message.noteType === "teacher" || message.noteType === "student"
          : message.noteType === "student";

      if (
        message.type !== "note:update" ||
        !canEditNote ||
        typeof message.content !== "string" ||
        message.content.length > 100_000
      ) {
        socket.send(JSON.stringify({ type: "error", error: "Invalid update." }));
        return;
      }

      const update = JSON.stringify({
        type: "note:update",
        noteType: message.noteType,
        content: message.content,
        updatedAt: Date.now(),
      });

      for (const connectedSocket of this.state.getWebSockets()) {
        if (connectedSocket === socket) continue;
        try {
          connectedSocket.send(update);
        } catch {
          // A closing socket must not prevent delivery to the others.
        }
      }
    } catch {
      try {
        socket.send(JSON.stringify({ type: "error", error: "Invalid JSON." }));
      } catch {
        // The sender disconnected before the error response was delivered.
      }
    }
  }

  async webSocketClose(socket, code, reason) {
    const attachment = socket.deserializeAttachment();
    const update = JSON.stringify({ type: "writer:clear", role: attachment?.role });
    for (const connectedSocket of this.state.getWebSockets()) {
      if (connectedSocket === socket) continue;
      try {
        connectedSocket.send(update);
      } catch {
        // The remaining clients will clear stale writer state on timeout.
      }
    }
    try {
      socket.close(code, reason);
    } catch {
      // The socket may already be closed by the runtime.
    }
  }
}

const UNO_COLORS = ["red", "yellow", "green", "blue"];
const UNO_ACTIONS = ["skip", "reverse", "draw2"];
// Até três bots por sala, além de qualquer número de humanos.
const MAX_UNO_BOTS = 3;
// Pequena pausa antes de cada jogada automática para a mesa acompanhar.
const UNO_BOT_TURN_DELAY_MS = 1200;

const isBot = (player) => player?.kind === "bot";

const createBotPlayer = (index) => ({
  id: `bot:${index}`,
  name: `Bot ${index}`,
  role: "student",
  kind: "bot",
  connected: true,
});

const createUnoDeck = () => {
  const cards = [];
  for (const color of UNO_COLORS) {
    cards.push({ color, value: "0" });
    for (let number = 1; number <= 9; number += 1) {
      cards.push({ color, value: String(number) }, { color, value: String(number) });
    }
    for (const value of UNO_ACTIONS) {
      cards.push({ color, value }, { color, value });
    }
  }
  for (let index = 0; index < 4; index += 1) {
    cards.push({ color: "wild", value: "wild" });
    cards.push({ color: "wild", value: "wild4" });
  }
  return cards.map((card, index) => ({ ...card, id: `card-${index}` }));
};

const shuffle = (cards) => {
  const next = [...cards];
  for (let index = next.length - 1; index > 0; index -= 1) {
    const target = Math.floor(Math.random() * (index + 1));
    [next[index], next[target]] = [next[target], next[index]];
  }
  return next;
};

const nextPlayerIndex = (game, steps = 1) => {
  const count = game.playerCount;
  return (game.currentPlayerIndex + game.direction * steps + count * steps) % count;
};

const canPlayCard = (card, game, hand) => {
  if (card.value === "wild") return true;
  if (card.value === "wild4") {
    return !hand.some(
      (candidate) =>
        candidate.id !== card.id && candidate.color === game.currentColor,
    );
  }
  return card.color === game.currentColor || card.value === game.discard.at(-1)?.value;
};

export class UnoRoom {
  constructor(state) {
    this.state = state;
  }

  async getRoom() {
    return (await this.state.storage.get("room")) ?? null;
  }

  async saveRoom(room) {
    await this.state.storage.put("room", room);
  }

  async fetch(request) {
    const url = new URL(request.url);
    const player = {
      id: request.headers.get("X-DBEC-Player-Id"),
      name: request.headers.get("X-DBEC-Player-Name"),
      role: request.headers.get("X-DBEC-Role"),
    };

    if (request.method === "POST" && url.pathname === "/create") {
      if (
        !player.id ||
        !player.name ||
        !["teacher", "student"].includes(player.role)
      ) {
        return Response.json({ error: "Unauthorized." }, { status: 401 });
      }
      const existing = await this.getRoom();
      if (existing) {
        return existing.hostId === player.id
          ? Response.json({ ok: true })
          : Response.json({ error: "Room code already in use." }, { status: 409 });
      }
      await this.saveRoom({
        status: "lobby",
        hostId: player.id,
        players: [{ ...player, kind: "human", connected: false }],
        game: null,
        winnerId: null,
        updatedAt: Date.now(),
      });
      return Response.json({ ok: true });
    }

    if (request.headers.get("Upgrade") !== "websocket") {
      return new Response("WebSocket upgrade required.", { status: 426 });
    }
    if (!player.id || !player.name || !["teacher", "student"].includes(player.role)) {
      return new Response("Unauthorized.", { status: 401 });
    }

    const room = await this.getRoom();
    if (!room) return new Response("Room not found.", { status: 404 });
    let roomPlayer = room.players.find((candidate) => candidate.id === player.id);
    if (!roomPlayer) {
      if (room.status !== "lobby") return new Response("Game already started.", { status: 409 });
      roomPlayer = { ...player, kind: "human", connected: true };
      const firstBotIndex = room.players.findIndex(isBot);
      if (firstBotIndex < 0) room.players.push(roomPlayer);
      else room.players.splice(firstBotIndex, 0, roomPlayer);
    } else {
      roomPlayer.connected = true;
      roomPlayer.name = player.name;
      roomPlayer.kind ??= "human";
    }
    await this.saveRoom(room);

    const pair = new WebSocketPair();
    const [client, server] = Object.values(pair);
    this.state.acceptWebSocket(server);
    server.serializeAttachment({ playerId: player.id });
    await this.broadcast(room);
    return new Response(null, { status: 101, webSocket: client });
  }

  viewFor(room, playerId) {
    const hand = room.game?.hands?.[playerId] ?? [];
    return {
      type: "room:state",
      status: room.status,
      hostId: room.hostId,
      winnerId: room.winnerId,
      botCount: room.players.filter(isBot).length,
      maxBots: MAX_UNO_BOTS,
      players: room.players.map((player, index) => ({
        id: player.id,
        name: player.name,
        role: player.role,
        kind: isBot(player) ? "bot" : "human",
        connected: player.connected,
        cardCount: room.game?.hands?.[player.id]?.length ?? 0,
        isCurrent: room.game?.currentPlayerIndex === index,
      })),
      game: room.game
        ? {
            hand,
            topCard: room.game.discard.at(-1),
            currentColor: room.game.currentColor,
            currentPlayerId: room.players[room.game.currentPlayerIndex]?.id,
            direction: room.game.direction,
            drawCount: room.game.drawPile.length,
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

  replenish(game) {
    if (game.drawPile.length) return;
    const topCard = game.discard.pop();
    game.drawPile = shuffle(game.discard);
    game.discard = topCard ? [topCard] : [];
  }

  drawCards(game, playerId, count) {
    for (let index = 0; index < count; index += 1) {
      this.replenish(game);
      const card = game.drawPile.pop();
      if (card) game.hands[playerId].push(card);
    }
  }

  // Aplica uma carta já validada e resolve os efeitos dela. É usado tanto pelo
  // humano (via WebSocket) quanto pelo bot, para as duas jogadas seguirem
  // exatamente as mesmas regras.
  playCard(room, playerId, card, color) {
    const game = room.game;
    const hand = game.hands[playerId];
    const cardIndex = hand.findIndex((candidate) => candidate.id === card.id);
    hand.splice(cardIndex, 1);
    game.discard.push(card);
    game.currentColor = card.color === "wild" ? color : card.color;
    if (!hand.length) {
      room.status = "finished";
      room.winnerId = playerId;
    } else if (card.value === "reverse") {
      game.direction *= -1;
      game.currentPlayerIndex = nextPlayerIndex(game, room.players.length === 2 ? 2 : 1);
    } else if (card.value === "skip") {
      game.currentPlayerIndex = nextPlayerIndex(game, 2);
    } else if (card.value === "draw2" || card.value === "wild4") {
      const targetIndex = nextPlayerIndex(game);
      this.drawCards(game, room.players[targetIndex].id, card.value === "draw2" ? 2 : 4);
      game.currentPlayerIndex = nextPlayerIndex(game, 2);
    } else {
      game.currentPlayerIndex = nextPlayerIndex(game);
    }
  }

  // Cor que o bot escolhe ao jogar um curinga: a que ele tem em maior número.
  bestBotColor(hand) {
    const counts = new Map();
    for (const card of hand) {
      if (card.color === "wild") continue;
      counts.set(card.color, (counts.get(card.color) ?? 0) + 1);
    }
    return UNO_COLORS.reduce(
      (best, color) => ((counts.get(color) ?? 0) > (counts.get(best) ?? 0) ? color : best),
      UNO_COLORS[0],
    );
  }

  chooseBotCard(room, playable, hand) {
    const game = room.game;
    const nextIndex = nextPlayerIndex(game);
    const nextHandSize = game.hands[room.players[nextIndex]?.id]?.length ?? 0;

    // Ataca quando o próximo jogador está quase batendo.
    if (nextHandSize <= 2) {
      const attack = playable.find((card) => card.value === "draw2")
        ?? playable.find((card) => card.value === "wild4")
        ?? playable.find((card) => card.value === "skip");
      if (attack) return attack;
    }

    // Guarda os curingas para quando não houver outra opção.
    const colored = playable.filter((card) => card.color !== "wild");
    if (!colored.length) return playable[0];

    // Mantém a cor atual enquanto possível, para sobrar carta combinando depois.
    const sameColor = colored.filter((card) => card.color === game.currentColor);
    return sameColor[0] ?? colored[0];
  }

  playBotTurn(room, bot) {
    const game = room.game;
    const hand = game.hands[bot.id] ?? [];
    const playable = hand.filter((card) => canPlayCard(card, game, hand));

    if (!playable.length) {
      this.drawCards(game, bot.id, 1);
      game.currentPlayerIndex = nextPlayerIndex(game);
      return;
    }

    const card = this.chooseBotCard(room, playable, hand);
    this.playCard(room, bot.id, card, card.color === "wild" ? this.bestBotColor(hand) : undefined);
  }

  // Só agenda alarme quando a vez é de um bot; em turno humano não existe
  // relógio e o alarme antigo é descartado.
  async scheduleBotTurn(room) {
    const current = room.status === "playing" && room.game
      ? room.players[room.game.currentPlayerIndex]
      : null;
    if (isBot(current)) {
      await this.state.storage.setAlarm(Date.now() + UNO_BOT_TURN_DELAY_MS);
    } else {
      await this.state.storage.deleteAlarm();
    }
  }

  async alarm() {
    const room = await this.getRoom();
    if (!room || room.status !== "playing" || !room.game) return;
    const bot = room.players[room.game.currentPlayerIndex];
    if (!isBot(bot)) return;

    this.playBotTurn(room, bot);
    room.updatedAt = Date.now();
    await this.scheduleBotTurn(room);
    await this.saveRoom(room);
    await this.broadcast(room);
  }

  removePlayer(room, targetPlayerId) {
    const leavingIndex = room.players.findIndex(
      (candidate) => candidate.id === targetPlayerId,
    );
    if (leavingIndex < 0) return null;

    const player = room.players[leavingIndex];
    const wasCurrentPlayer = room.game?.currentPlayerIndex === leavingIndex;
    room.players.splice(leavingIndex, 1);

    if (room.game) {
      const returnedCards = room.game.hands[targetPlayerId] ?? [];
      delete room.game.hands[targetPlayerId];
      room.game.drawPile = shuffle([...room.game.drawPile, ...returnedCards]);
      room.game.playerCount = room.players.length;

      if (room.winnerId === targetPlayerId) room.winnerId = null;
      if (room.players.length === 1 && room.status === "playing") {
        room.status = "finished";
        room.winnerId = room.players[0].id;
        room.game.currentPlayerIndex = 0;
      } else if (room.players.length > 0) {
        if (leavingIndex < room.game.currentPlayerIndex) {
          room.game.currentPlayerIndex -= 1;
        } else if (wasCurrentPlayer) {
          room.game.currentPlayerIndex =
            room.game.direction === 1
              ? leavingIndex % room.players.length
              : (leavingIndex - 1 + room.players.length) % room.players.length;
        }
      }
    }

    return player;
  }

  async startGame(room) {
    const deck = shuffle(createUnoDeck());
    const hands = Object.fromEntries(room.players.map((player) => [player.id, []]));
    for (let round = 0; round < 7; round += 1) {
      for (const player of room.players) hands[player.id].push(deck.pop());
    }
    let firstCard = deck.pop();
    while (firstCard?.color === "wild" || UNO_ACTIONS.includes(firstCard?.value)) {
      deck.unshift(firstCard);
      firstCard = deck.pop();
    }
    room.status = "playing";
    room.winnerId = null;
    room.game = {
      hands,
      playerCount: room.players.length,
      drawPile: deck,
      discard: [firstCard],
      currentColor: firstCard.color,
      currentPlayerIndex: 0,
      direction: 1,
    };
  }

  async webSocketMessage(socket, rawMessage) {
    const { playerId } = socket.deserializeAttachment() ?? {};
    const room = await this.getRoom();
    if (!room || !playerId) return;
    try {
      const message = JSON.parse(rawMessage);
      if (message.type === "room:configure") {
        if (playerId !== room.hostId) throw new Error("Only the host can add bots.");
        if (room.status !== "lobby") throw new Error("Bots can only be changed in the lobby.");
        const botCount = Number(message.botCount);
        if (!Number.isInteger(botCount) || botCount < 0 || botCount > MAX_UNO_BOTS) {
          throw new Error(`This room allows at most ${MAX_UNO_BOTS} bots.`);
        }
        const humans = room.players.filter((player) => !isBot(player));
        room.players = [
          ...humans,
          ...Array.from({ length: botCount }, (_, index) => createBotPlayer(index + 1)),
        ];
      } else if (message.type === "game:start") {
        room.players = room.players.filter((player) => player.connected);
        if (playerId !== room.hostId || room.players.length < 2) throw new Error("At least two connected players are required.");
        await this.startGame(room);
      } else if (message.type === "game:restart") {
        if (playerId !== room.hostId) throw new Error("Only the host can restart.");
        await this.startGame(room);
      } else if (message.type === "player:remove") {
        if (playerId !== room.hostId) throw new Error("Only the host can remove players.");
        if (typeof message.playerId !== "string" || message.playerId === room.hostId) {
          throw new Error("That player cannot be removed.");
        }
        const removedPlayer = this.removePlayer(room, message.playerId);
        if (!removedPlayer) throw new Error("Player not found.");

        const removedMessage = JSON.stringify({
          type: "player:removed",
          playerId: removedPlayer.id,
          playerName: removedPlayer.name,
          message: `You were removed from the room by the host.`,
        });
        room.updatedAt = Date.now();
        await this.saveRoom(room);
        for (const connectedSocket of this.state.getWebSockets()) {
          if (connectedSocket.deserializeAttachment()?.playerId !== removedPlayer.id) continue;
          try {
            connectedSocket.send(removedMessage);
            connectedSocket.close(1000, "Removed by host");
          } catch {}
        }
      } else if (message.type === "card:draw") {
        if (room.status !== "playing" || room.players[room.game.currentPlayerIndex]?.id !== playerId) throw new Error("It is not your turn.");
        this.drawCards(room.game, playerId, 1);
        room.game.currentPlayerIndex = nextPlayerIndex(room.game);
      } else if (message.type === "card:play") {
        const game = room.game;
        if (room.status !== "playing" || room.players[game.currentPlayerIndex]?.id !== playerId) throw new Error("It is not your turn.");
        const hand = game.hands[playerId];
        const card = hand.find((candidate) => candidate.id === message.cardId);
        if (!card || !canPlayCard(card, game, hand)) throw new Error("That card cannot be played.");
        if (card.color === "wild" && !UNO_COLORS.includes(message.color)) throw new Error("Choose a color.");
        this.playCard(room, playerId, card, message.color);
      } else {
        throw new Error("Unknown action.");
      }
      room.updatedAt = Date.now();
      await this.scheduleBotTurn(room);
      await this.saveRoom(room);
      await this.broadcast(room);
    } catch (error) {
      socket.send(JSON.stringify({ type: "error", error: error instanceof Error ? error.message : "Invalid action." }));
    }
  }

  async webSocketClose(socket, code, reason) {
    const { playerId } = socket.deserializeAttachment() ?? {};
    const room = await this.getRoom();
    if (room && playerId) {
      const stillConnected = this.state.getWebSockets().some((candidate) => candidate !== socket && candidate.deserializeAttachment()?.playerId === playerId);
      if (playerId === room.hostId && !stillConnected) {
        const hostName =
          room.players.find((player) => player.id === room.hostId)?.name ??
          "The room creator";
        const closedMessage = JSON.stringify({
          type: "room:closed",
          hostName,
          message: `${hostName} closed the room.`,
        });
        for (const connectedSocket of this.state.getWebSockets()) {
          if (connectedSocket === socket) continue;
          try {
            connectedSocket.send(closedMessage);
            connectedSocket.close(1000, "Host closed the room");
          } catch {}
        }
        await this.state.storage.delete("room");
        await this.state.storage.deleteAlarm();
        socket.close(code, reason);
        return;
      }
      const player = room.players.find((candidate) => candidate.id === playerId);
      if (player && !stillConnected) {
        const wasConnected = player.connected;
        const leavingIndex = room.players.findIndex(
          (candidate) => candidate.id === playerId,
        );
        const wasCurrentPlayer =
          room.game?.currentPlayerIndex === leavingIndex;

        room.players.splice(leavingIndex, 1);

        if (room.game) {
          delete room.game.hands[playerId];
          room.game.playerCount = room.players.length;

          if (room.players.length === 1 && room.status === "playing") {
            room.status = "finished";
            room.winnerId = room.players[0].id;
            room.game.currentPlayerIndex = 0;
          } else if (room.players.length > 0) {
            if (leavingIndex < room.game.currentPlayerIndex) {
              room.game.currentPlayerIndex -= 1;
            } else if (wasCurrentPlayer) {
              room.game.currentPlayerIndex =
                room.game.direction === 1
                  ? leavingIndex % room.players.length
                  : (leavingIndex - 1 + room.players.length) %
                    room.players.length;
            }
          }
        }

        if (wasConnected) {
          const leftMessage = JSON.stringify({
            type: "player:left",
            playerId: player.id,
            playerName: player.name,
            message: `${player.name} left the room.`,
          });
          for (const connectedSocket of this.state.getWebSockets()) {
            if (connectedSocket === socket) continue;
            try {
              connectedSocket.send(leftMessage);
            } catch {}
          }
        }
      }
      await this.scheduleBotTurn(room);
      await this.saveRoom(room);
      await this.broadcast(room);
    }
    socket.close(code, reason);
  }
}
export default {
  async fetch() {
    return new Response("Not found.", { status: 404 });
  },
};
const drawThemes = new Map(themes.map((theme) => [theme.id, theme]));

// Níveis CEFR usados pelos botões do jogo, do mais fácil ao mais difícil.
const drawLevels = new Set(["a1", "a2", "b1", "b2", "c1"]);
const DEFAULT_DRAW_LEVEL = "a1";
// Salas criadas antes dos níveis CEFR guardaram estes nomes no storage.
const LEGACY_DRAW_LEVELS = {
  beginner: "a1",
  intermediate: "b1",
  advanced: "c1",
};

// Aceita tanto os níveis CEFR atuais quanto os nomes antigos, para que uma
// versão antiga do site consiga criar salas depois de uma atualização do Worker.
const normalizeDrawLevel = (value) =>
  LEGACY_DRAW_LEVELS[value] ?? (drawLevels.has(value) ? value : null);

const drawLevelFor = (room) => normalizeDrawLevel(room.difficulty) ?? DEFAULT_DRAW_LEVEL;

// Tempo de cada rodada. 60 segundos é o padrão do Gartic; 0 desliga o relógio.
const DEFAULT_DRAW_TIMER_SECONDS = 60;
const MAX_DRAW_TIMER_SECONDS = 600;
// Pausa curta mostrando a palavra antes da próxima rodada, como no Gartic.
const DRAW_INTERMISSION_SECONDS = 5;
const normalizeDrawTimer = (value) => {
  if (value === undefined || value === null || value === "") return DEFAULT_DRAW_TIMER_SECONDS;
  const seconds = Number(value);
  if (!Number.isFinite(seconds)) return DEFAULT_DRAW_TIMER_SECONDS;
  return Math.min(MAX_DRAW_TIMER_SECONDS, Math.max(0, Math.round(seconds)));
};


const isValidDrawPoint = (point) =>
  Array.isArray(point) &&
  point.length === 2 &&
  point.every((n) => Number.isFinite(n) && n >= 0 && n <= 1);

const isValidDrawColor = (color) =>
  typeof color === "string" && /^#[0-9a-f]{6}$/i.test(color);

// O traço em andamento pode ficar bem maior que o traço final (que chega
// compactado). Este teto só evita mensagens absurdas.
const MAX_DRAFT_POINTS = 4000;


export class DrawRoom {
  constructor(state) {
    this.state = state;
  }

  async getRoom() {
    const room = (await this.state.storage.get("room")) ?? null;
    if (room) room.draft = (await this.state.storage.get("draft")) ?? null;
    return room;
  }

  async saveRoom(room) {
    // O traço em andamento fica numa chave separada: o preview ao vivo é
    // reescrito a cada lote de pontos sem gravar a sala inteira.
    const { draft, ...persisted } = room;
    await this.state.storage.put("room", persisted);
  }

  async fetch(request) {
    const url = new URL(request.url);
    const player = {
      id: request.headers.get("X-DBEC-Player-Id"),
      name: request.headers.get("X-DBEC-Player-Name"),
      role: request.headers.get("X-DBEC-Role"),
    };
    if (!player.id || !player.name || !["teacher", "student"].includes(player.role)) {
      return new Response("Unauthorized.", { status: 401 });
    }
    if (request.method === "POST" && url.pathname === "/create") {
      const { themeId, difficulty = DEFAULT_DRAW_LEVEL, timerSeconds } = await request.json().catch(() => ({}));
      const level = normalizeDrawLevel(difficulty);
      if (!drawThemes.has(themeId)) return Response.json({ error: "Choose a theme." }, { status: 400 });
      if (!level) return Response.json({ error: "Choose a level." }, { status: 400 });
      if (await this.getRoom()) return Response.json({ error: "Room code already in use." }, { status: 409 });
      await this.saveRoom({ status: "lobby", themeId, difficulty: level, timerSeconds: normalizeDrawTimer(timerSeconds), hostId: player.id, players: [{ ...player, connected: false, score: 0 }], round: 0, drawerIndex: 0, word: null, strokes: [], redo: [], guesses: [], usedWords: [] });
      return Response.json({ ok: true });
    }
    if (request.headers.get("Upgrade") !== "websocket") return new Response("WebSocket upgrade required.", { status: 426 });
    const room = await this.getRoom();
    if (!room) return new Response("Room not found.", { status: 404 });
    let member = room.players.find((item) => item.id === player.id);
    if (!member) {
      if (room.status !== "lobby") return new Response("Game already started.", { status: 409 });
      member = { ...player, connected: true, score: 0 };
      room.players.push(member);
    } else {
      member.connected = true;
      member.name = player.name;
    }
    await this.saveRoom(room);
    const pair = new WebSocketPair();
    const [client, server] = Object.values(pair);
    this.state.acceptWebSocket(server);
    server.serializeAttachment({ playerId: player.id });
    await this.broadcast(room);
    return new Response(null, { status: 101, webSocket: client });
  }

  viewFor(room, playerId) {
    const now = Date.now();
    return {
      type: "room:state", status: room.status, themeId: room.themeId, difficulty: drawLevelFor(room), hostId: room.hostId,
      players: room.players.map(({ id, name, role, connected, score }) => ({ id, name, role, connected, score })),
      round: room.round, drawerId: room.players[room.drawerIndex]?.id ?? null,
      word: room.status === "playing" && room.players[room.drawerIndex]?.id === playerId ? room.word : null,
      wordLength: room.word?.replace(/[^a-z]/gi, "").length ?? 0,
      hint: room.status === "playing" && room.word
        ? room.word.split(" ").map((part) => part[0]?.toUpperCase() + "_".repeat(Math.max(0, part.length - 1))).join("  ")
        : null,
      strokes: room.strokes, guesses: room.guesses,
      draft: room.draft ?? null,
      canUndo: room.strokes.length > 0,
      canRedo: (room.redo?.length ?? 0) > 0,
      revealedWord: room.status === "round-end" || room.status === "finished" ? room.word : null,
      timerSeconds: room.timerSeconds ?? DEFAULT_DRAW_TIMER_SECONDS,
      roundEndsAt: room.status === "playing" ? room.roundEndsAt ?? null : null,
      nextRoundAt: room.status === "round-end" ? room.nextRoundAt ?? null : null,
      now,
    };
  }

  async scheduleAlarm(room) {
    const due = room.status === "playing"
      ? room.roundEndsAt ?? null
      : room.status === "round-end"
        ? room.nextRoundAt ?? null
        : null;
    if (due) await this.state.storage.setAlarm(due);
    else await this.state.storage.deleteAlarm();
  }

  // Encerra a rodada atual e agenda a próxima. Vale para acerto, tempo
  // esgotado e "skip", então todos veem a palavra por alguns segundos.
  endRound(room, now = Date.now()) {
    room.status = "round-end";
    room.roundEndsAt = null;
    room.nextRoundAt = now + DRAW_INTERMISSION_SECONDS * 1000;
    room.draft = null;
  }

  async alarm() {
    const room = await this.getRoom();
    if (!room) return;
    const now = Date.now();
    if (room.status === "playing" && room.roundEndsAt && room.roundEndsAt <= now) {
      this.endRound(room, now);
      await this.state.storage.delete("draft");
      await this.saveRoom(room);
      await this.scheduleAlarm(room);
      await this.broadcast(room);
      return;
    }
    if (room.status === "round-end" && room.nextRoundAt && room.nextRoundAt <= now) {
      // Sem dois jogadores conectados o jogo fica parado na revelação; o host
      // retoma quando alguém voltar.
      if (room.players.filter((player) => player.connected).length >= 2) {
        this.nextRound(room);
      } else {
        room.nextRoundAt = null;
      }
      await this.saveRoom(room);
      await this.scheduleAlarm(room);
      await this.broadcast(room);
      return;
    }
    // Alarme disparado um pouco antes do horário: reagenda em vez de travar.
    await this.scheduleAlarm(room);
  }

  async broadcast(room) {
    for (const socket of this.state.getWebSockets()) {
      try { socket.send(JSON.stringify(this.viewFor(room, socket.deserializeAttachment()?.playerId))); } catch {}
    }
  }

  // Sorteia uma palavra que ainda não saiu nesta sala. Devolve null quando o
  // nível inteiro já foi usado: o jogo termina, nunca repete.
  nextWord(room) {
    const words = drawThemes.get(room.themeId).words[drawLevelFor(room)];
    const used = Array.isArray(room.usedWords) ? room.usedWords : [];
    const available = words.filter((word) => !used.includes(word));
    if (!available.length) return null;
    const word = available[Math.floor(Math.random() * available.length)];
    room.usedWords = [...used, word];
    return word;
  }

  // Fim de jogo: todas as palavras do nível foram usadas. Só o host reinicia,
  // zerando o placar e o histórico de palavras.
  finishGame(room) {
    room.status = "finished";
    room.roundEndsAt = null;
    room.nextRoundAt = null;
    room.draft = null;
  }

  nextRound(room) {
    const connected = room.players.filter((player) => player.connected);
    if (connected.length < 2) throw new Error("At least two connected players are required.");
    const word = this.nextWord(room);
    if (!word) {
      this.finishGame(room);
      return;
    }
    room.word = word;
    room.drawerIndex = room.round === 0 ? room.players.findIndex((player) => player.connected) : (room.drawerIndex + 1) % room.players.length;
    while (!room.players[room.drawerIndex].connected) room.drawerIndex = (room.drawerIndex + 1) % room.players.length;
    room.round += 1;
    room.status = "playing";
    room.strokes = [];
    room.redo = [];
    room.draft = null;
    room.guesses = [];
    room.roundStartedAt = Date.now();
    room.timerSeconds = normalizeDrawTimer(room.timerSeconds);
    room.roundEndsAt = room.timerSeconds > 0 ? room.roundStartedAt + room.timerSeconds * 1000 : null;
    room.nextRoundAt = null;
  }

  removePlayer(room, targetPlayerId) {
    const index = room.players.findIndex((player) => player.id === targetPlayerId);
    if (index < 0) return null;

    const [player] = room.players.splice(index, 1);
    room.guesses = (room.guesses ?? []).filter(
      (guess) => guess.playerId !== targetPlayerId,
    );

    if (room.status === "playing" && room.drawerIndex === index) {
      // Sem o desenhista a rodada não continua: revela a palavra e agenda a
      // próxima, começando pelo jogador que ficou na posição seguinte.
      room.drawerIndex = -1;
      this.endRound(room);
    } else if (index < room.drawerIndex) {
      room.drawerIndex -= 1;
    }

    if (room.status !== "lobby" && room.players.length < 2) {
      this.finishGame(room);
    }

    return player;
  }

  async webSocketMessage(socket, rawMessage) {
    const { playerId } = socket.deserializeAttachment() ?? {};
    const room = await this.getRoom();
    if (!room || !playerId) return;
    try {
      const message = JSON.parse(rawMessage);
      // Draft messages are only for the live preview: they broadcast but do not
      // touch storage, so a long stroke does not rewrite the room on every move.
      let persist = true;
      let removedPlayer = null;
      if (message.type === "game:start" || message.type === "game:next") {
        if (playerId !== room.hostId) throw new Error("Only the host can start a round.");
        if (message.type === "game:start" && room.status !== "lobby" || message.type === "game:next" && room.status !== "round-end") throw new Error("The round cannot start yet.");
        this.nextRound(room);
      } else if (message.type === "game:restart") {
        if (playerId !== room.hostId) throw new Error("Only the host can restart the game.");
        if (room.status !== "finished") throw new Error("The game is still running.");
        room.usedWords = [];
        room.round = 0;
        room.drawerIndex = 0;
        room.word = null;
        for (const player of room.players) player.score = 0;
        this.nextRound(room);
      } else if (message.type === "player:remove") {
        if (playerId !== room.hostId) throw new Error("Only the host can remove players.");
        if (typeof message.playerId !== "string" || message.playerId === room.hostId) throw new Error("That player cannot be removed.");
        removedPlayer = this.removePlayer(room, message.playerId);
        if (!removedPlayer) throw new Error("Player not found.");
      } else if (message.type === "draw:draft-start") {
        if (room.status !== "playing" || room.players[room.drawerIndex]?.id !== playerId) throw new Error("Only the artist can draw.");
        const stroke = message.stroke;
        const isShape = ["line", "rectangle", "ellipse"].includes(stroke?.tool);
        const validStroke = (["brush", "eraser"].includes(stroke?.tool) || isShape)
          && isValidDrawColor(stroke.color)
          && Array.isArray(stroke.points) && stroke.points.length >= 2
          && (!isShape || stroke.points.length === 2)
          && stroke.points.every(isValidDrawPoint)
          && Number.isFinite(stroke.width) && stroke.width >= 1 && stroke.width <= 24;
        if (!validStroke) throw new Error("Invalid drawing action.");
        room.draft = {
          tool: stroke.tool,
          points: stroke.points.slice(0, MAX_DRAFT_POINTS),
          color: stroke.color,
          width: stroke.width,
          ...(isShape ? { filled: stroke.filled === true } : {}),
        };
        persist = false;
      } else if (message.type === "draw:draft-shape") {
        if (room.status !== "playing" || room.players[room.drawerIndex]?.id !== playerId) throw new Error("Only the artist can draw.");
        if (!room.draft || !["line", "rectangle", "ellipse"].includes(room.draft.tool) || !isValidDrawPoint(message.end)) throw new Error("Invalid drawing action.");
        room.draft.points[1] = message.end;
        persist = false;
      } else if (message.type === "draw:draft-points") {
        if (room.status !== "playing" || room.players[room.drawerIndex]?.id !== playerId) throw new Error("Only the artist can draw.");
        if (!room.draft) throw new Error("No stroke in progress.");
        const points = Array.isArray(message.points) ? message.points : [];
        if (!points.length || !points.every(isValidDrawPoint)) throw new Error("Invalid drawing action.");
        room.draft.points.push(...points);
        if (room.draft.points.length > MAX_DRAFT_POINTS) room.draft.points.length = MAX_DRAFT_POINTS;
        persist = false;
      } else if (message.type === "draw:stroke") {
        if (room.status !== "playing" || room.players[room.drawerIndex]?.id !== playerId) throw new Error("Only the artist can draw.");
        const stroke = message.stroke;
        const isShape = ["line", "rectangle", "ellipse"].includes(stroke?.tool);
        const validStroke = stroke?.tool === "bucket"
          ? isValidDrawPoint(stroke.point) && isValidDrawColor(stroke.color)
          : (["brush", "eraser"].includes(stroke?.tool) || isShape) && isValidDrawColor(stroke.color) && Array.isArray(stroke.points) && stroke.points.length >= 2 && stroke.points.length <= MAX_STROKE_POINTS && (!isShape || stroke.points.length === 2) && stroke.points.every(isValidDrawPoint) && Number.isFinite(stroke.width) && stroke.width >= 1 && stroke.width <= 24;
        if (!validStroke) throw new Error("Invalid drawing action.");
        room.strokes.push(stroke);
        // Qualquer traço novo começa uma nova linha do tempo: o que foi desfeito
        // não pode mais ser refeito.
        room.redo = [];
        room.draft = null;
        if (room.strokes.length > 400) room.strokes.shift();
      } else if (message.type === "draw:undo" || message.type === "draw:redo") {
        if (room.status !== "playing" || room.players[room.drawerIndex]?.id !== playerId) throw new Error("Only the artist can edit the drawing.");
        room.draft = null;
        room.redo ??= [];
        if (message.type === "draw:undo") {
          if (!room.strokes.length) throw new Error("There is nothing to undo.");
          room.redo.push(room.strokes.pop());
          if (room.redo.length > 400) room.redo.shift();
        } else {
          if (!room.redo.length) throw new Error("There is nothing to redo.");
          room.strokes.push(room.redo.pop());
        }
      } else if (message.type === "draw:clear") {
        if (room.status !== "playing" || room.players[room.drawerIndex]?.id !== playerId) throw new Error("Only the artist can clear the canvas.");
        room.strokes = [];
        room.redo = [];
        room.draft = null;
      } else if (message.type === "guess:submit") {
        if (room.status !== "playing" || room.players[room.drawerIndex]?.id === playerId) throw new Error("Wait for your turn to guess.");
        const guess = String(message.guess ?? "").trim().slice(0, 60);
        if (!guess) throw new Error("Enter a guess.");
        const player = room.players.find((item) => item.id === playerId);
        if (!player) throw new Error("Player not found.");
        const correct = guess.toLocaleLowerCase("en").replace(/[^a-z0-9]/g, "") === room.word.toLocaleLowerCase("en").replace(/[^a-z0-9]/g, "");
        room.guesses.push({ playerId, name: player.name, guess: correct ? "guessed the word!" : guess, correct });
        if (room.guesses.length > 40) room.guesses.shift();
        if (correct) {
          player.score += 10;
          room.players[room.drawerIndex].score += 5;
          this.endRound(room);
        }
      } else if (message.type === "game:skip") {
        if (playerId !== room.hostId || room.status !== "playing") throw new Error("Only the host can skip a round.");
        this.endRound(room);
      } else throw new Error("Unknown action.");
      if (removedPlayer) {
        const notice = JSON.stringify({
          type: "player:removed",
          playerId: removedPlayer.id,
          playerName: removedPlayer.name,
          message: "You were removed from the room by the host.",
        });
        for (const peer of this.state.getWebSockets()) {
          if (peer.deserializeAttachment()?.playerId !== removedPlayer.id) continue;
          try { peer.send(notice); peer.close(1000, "Removed by host"); } catch {}
        }
      }
      if (persist) {
        if (room.draft) await this.state.storage.put("draft", room.draft);
        else await this.state.storage.delete("draft");
        await this.saveRoom(room);
        await this.scheduleAlarm(room);
      } else {
        await this.state.storage.put("draft", room.draft);
      }
      await this.broadcast(room);
    } catch (error) {
      socket.send(JSON.stringify({ type: "error", error: error instanceof Error ? error.message : "Invalid action." }));
    }
  }

  async webSocketClose(socket, code, reason) {
    const { playerId } = socket.deserializeAttachment() ?? {};
    const room = await this.getRoom();
    if (room && playerId) {
      const player = room.players.find((item) => item.id === playerId);
      if (player && !this.state.getWebSockets().some((peer) => peer !== socket && peer.deserializeAttachment()?.playerId === playerId)) {
        player.connected = false;
        if (playerId === room.hostId) {
          for (const peer of this.state.getWebSockets()) {
            if (peer !== socket) { try { peer.send(JSON.stringify({ type: "room:closed" })); peer.close(1000, "Host left"); } catch {} }
          }
          await this.state.storage.delete("room");
          await this.state.storage.delete("draft");
          await this.state.storage.deleteAlarm();
        } else {
          if (room.status === "playing" && room.players[room.drawerIndex]?.id === playerId) {
            this.endRound(room);
          }
          await this.saveRoom(room);
          await this.scheduleAlarm(room);
          await this.broadcast(room);
        }
      }
    }
    socket.close(code, reason);
  }
}
