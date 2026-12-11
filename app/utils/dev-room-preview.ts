/**
 * Salas de demonstração para o `npm run dev`.
 *
 * As funções reais de `/api/uno`, `/api/draw` e `/api/scrabble` vivem nas
 * Pages Functions, que só existem no domínio publicado. No localhost o botão
 * "Create room" abriria um erro 404 e não daria para revisar o layout.
 *
 * Este módulo simula o WebSocket do servidor com o mesmo formato de
 * `room:state` usado em produção. Ele nunca é ativado fora de `import.meta.env.DEV`
 * e serve apenas para conferir a interface (lobby, painel de jogadores e a
 * tela inicial de cada jogo).
 */

export type PreviewPlayer = {
  id: string;
  name: string;
};

type ListenerEvent = {
  data?: string;
  wasClean?: boolean;
  code?: number;
  reason?: string;
};

type Listener = (event: ListenerEvent) => void;

type PreviewMessage = Record<string, unknown> & { type?: string };

type Update = () => void;

class PreviewSocket {
  readyState = 1;
  private listeners = new Map<string, Set<Listener>>();

  constructor(
    private readonly view: () => unknown,
    private readonly handle: (message: PreviewMessage, update: Update) => void,
  ) {
    queueMicrotask(() => {
      this.dispatch("open", {});
      this.publish();
    });
  }

  addEventListener(type: string, listener: Listener) {
    const listeners = this.listeners.get(type) ?? new Set<Listener>();
    listeners.add(listener);
    this.listeners.set(type, listeners);
  }

  removeEventListener(type: string, listener: Listener) {
    this.listeners.get(type)?.delete(listener);
  }

  send(raw: string) {
    let message: PreviewMessage;
    try {
      message = JSON.parse(raw) as PreviewMessage;
    } catch {
      return;
    }
    this.handle(message, () => this.publish());
  }

  close() {
    this.readyState = 3;
    this.dispatch("close", { wasClean: true, code: 1000, reason: "" });
  }

  private publish() {
    this.dispatch("message", { data: JSON.stringify(this.view()) });
  }

  private dispatch(type: string, event: ListenerEvent) {
    for (const listener of this.listeners.get(type) ?? []) listener(event);
  }
}

const toWebSocket = (socket: PreviewSocket) => socket as unknown as WebSocket;

/* ------------------------------------------------------------------ UNO */

type UnoColor = "red" | "yellow" | "green" | "blue" | "wild";
type UnoCard = { id: string; color: UnoColor; value: string };
type UnoPreviewPlayer = PreviewPlayer & {
  role: "teacher" | "student";
  kind: "human" | "bot";
  connected: boolean;
};

const unoColors: Exclude<UnoColor, "wild">[] = ["red", "yellow", "green", "blue"];

const unoBots = (count: number): UnoPreviewPlayer[] =>
  Array.from({ length: count }, (_, index) => ({
    id: `bot:${index + 1}`,
    name: `Bot ${index + 1}`,
    role: "student",
    kind: "bot",
    connected: true,
  }));

export const createUnoPreviewSocket = (player: PreviewPlayer): WebSocket => {
  let human: UnoPreviewPlayer = {
    id: player.id,
    name: player.name,
    role: "teacher",
    kind: "human",
    connected: true,
  };
  let players: UnoPreviewPlayer[] = [human, ...unoBots(1)];
  let status: "lobby" | "playing" | "finished" = "lobby";
  let winnerId: string | null = null;
  let game: {
    hands: Record<string, UnoCard[]>;
    discard: UnoCard[];
    currentColor: Exclude<UnoColor, "wild">;
    currentPlayerIndex: number;
    direction: 1 | -1;
    drawPile: string[];
  } | null = null;

  const start = () => {
    const hands: Record<string, UnoCard[]> = {};
    players.forEach((seat, seatIndex) => {
      hands[seat.id] = Array.from({ length: 7 }, (_, cardIndex) => ({
        id: `${seat.id}-${cardIndex}`,
        color: unoColors[(seatIndex + cardIndex) % unoColors.length],
        value: String(((seatIndex + cardIndex) % 9) + 1),
      }));
    });
    status = "playing";
    winnerId = null;
    game = {
      hands,
      discard: [{ id: "preview-top", color: "red", value: "7" }],
      currentColor: "red",
      currentPlayerIndex: 0,
      direction: 1,
      drawPile: Array.from({ length: 80 }, (_, index) => `deck-${index}`),
    };
  };

  const configureBots = (count: number) => {
    const next = Math.max(0, Math.min(3, Math.floor(count)));
    players = [human, ...unoBots(next)];
    status = "lobby";
    winnerId = null;
    game = null;
  };

  const nextTurn = () => {
    if (!game || !players.length) return;
    game.currentPlayerIndex = (game.currentPlayerIndex + 1) % players.length;
  };

  const view = () => ({
    type: "room:state",
    status,
    hostId: human.id,
    winnerId,
    botCount: players.filter((seat) => seat.kind === "bot").length,
    maxBots: 3,
    players: players.map((seat, index) => ({
      id: seat.id,
      name: seat.name,
      role: seat.role,
      kind: seat.kind,
      connected: seat.connected,
      cardCount: game?.hands[seat.id]?.length ?? 0,
      isCurrent: game?.currentPlayerIndex === index,
    })),
    game: game
      ? {
          hand: game.hands[human.id] ?? [],
          topCard: game.discard.at(-1) ?? null,
          currentColor: game.currentColor,
          currentPlayerId: players[game.currentPlayerIndex]?.id ?? null,
          direction: game.direction,
          drawCount: game.drawPile.length,
        }
      : null,
  });

  return toWebSocket(
    new PreviewSocket(view, (message, update) => {
      switch (message.type) {
        case "room:configure":
          configureBots(Number(message.botCount));
          break;
        case "game:start":
        case "game:restart":
          if (players.length >= 2) start();
          break;
        case "player:remove": {
          const target = String(message.playerId);
          players = players.filter((seat) => seat.id !== target);
          if (game) {
            delete game.hands[target];
            game.currentPlayerIndex = Math.min(
              game.currentPlayerIndex,
              Math.max(players.length - 1, 0),
            );
          }
          human = players.find((seat) => seat.kind === "human") ?? human;
          break;
        }
        case "card:play": {
          if (!game) break;
          const cardId = String(message.cardId);
          const hand = game.hands[human.id] ?? [];
          const card = hand.find((candidate) => candidate.id === cardId);
          if (!card) break;
          game.hands[human.id] = hand.filter((candidate) => candidate.id !== cardId);
          game.discard.push(card);
          game.currentColor =
            card.color === "wild" ? "red" : card.color;
          if (!game.hands[human.id].length) {
            status = "finished";
            winnerId = human.id;
          } else {
            nextTurn();
          }
          break;
        }
        case "card:draw": {
          if (!game) break;
          game.hands[human.id] = [
            ...(game.hands[human.id] ?? []),
            {
              id: `drawn-${Date.now()}`,
              color: "blue",
              value: "5",
            },
          ];
          nextTurn();
          break;
        }
        default:
          return;
      }
      update();
    }),
  );
};

/* --------------------------------------------------------- Draw & Guess */

type DrawPreviewPlayer = PreviewPlayer & { connected: boolean; score: number };

type DrawPreviewOptions = PreviewPlayer & {
  themeId: string;
  difficulty: "a1" | "a2" | "b1" | "b2" | "c1";
  timerSeconds: number;
};

const drawStudents = (): DrawPreviewPlayer[] => [
  { id: "preview:student-1", name: "Student 1", connected: true, score: 10 },
  { id: "preview:student-2", name: "Student 2", connected: true, score: 0 },
];

const drawWords = ["elephant", "giraffe", "bicycle", "sandwich"];

export const createDrawPreviewSocket = (
  options: DrawPreviewOptions,
): WebSocket => {
  let players: DrawPreviewPlayer[] = [
    {
      id: options.id,
      name: options.name,
      connected: true,
      score: 0,
    },
    ...drawStudents(),
  ];
  let status: "lobby" | "playing" | "round-end" | "finished" = "lobby";
  let drawerId: string | null = null;
  let word: string | null = null;
  let round = 0;
  let roundEndsAt: number | null = null;
  let nextRoundAt: number | null = null;
  let guesses: {
    playerId: string;
    name: string;
    guess: string;
    correct: boolean;
  }[] = [];
  let wordIndex = 0;

  const startRound = () => {
    word = drawWords[wordIndex % drawWords.length];
    wordIndex += 1;
    round += 1;
    status = "playing";
    drawerId = options.id;
    guesses = [];
    roundEndsAt =
      options.timerSeconds > 0
        ? Date.now() + options.timerSeconds * 1000
        : null;
    nextRoundAt = null;
  };

  const endRound = () => {
    status = "round-end";
    roundEndsAt = null;
    nextRoundAt = Date.now() + 5000;
  };

  const view = () => ({
    type: "room:state",
    status,
    themeId: options.themeId,
    difficulty: options.difficulty,
    hostId: options.id,
    players: players.map(({ id, name, connected, score }) => ({
      id,
      name,
      connected,
      score,
    })),
    round,
    drawerId,
    word: status === "playing" && drawerId === options.id ? word : null,
    wordLength: word?.replace(/[^a-z]/gi, "").length ?? 0,
    hint:
      status === "playing" && word
        ? word
            .split("")
            .map((letter, index) => (index === 0 ? letter.toUpperCase() : "_"))
            .join("")
        : null,
    strokes: [],
    guesses,
    draft: null,
    canUndo: false,
    canRedo: false,
    revealedWord: status === "round-end" || status === "finished" ? word : null,
    timerSeconds: options.timerSeconds,
    roundEndsAt: status === "playing" ? roundEndsAt : null,
    nextRoundAt: status === "round-end" ? nextRoundAt : null,
    now: Date.now(),
  });

  return toWebSocket(
    new PreviewSocket(view, (message, update) => {
      switch (message.type) {
        case "game:start":
        case "game:next":
        case "game:restart":
          startRound();
          break;
        case "game:skip":
          endRound();
          break;
        case "guess:submit": {
          const guess = String(message.guess ?? "").trim();
          if (!guess) break;
          guesses = [
            ...guesses,
            {
              playerId: options.id,
              name: options.name,
              guess,
              correct: false,
            },
          ].slice(-20);
          break;
        }
        case "player:remove": {
          const target = String(message.playerId);
          players = players.filter((seat) => seat.id !== target);
          if (target === options.id) break;
          if (target === drawerId && status === "playing") endRound();
          break;
        }
        default:
          return;
      }
      update();
    }),
  );
};

/* --------------------------------------------------------------- Scrabble */

type ScrabbleBotLevel = "easy" | "medium" | "hard";

type ScrabblePreviewOptions = PreviewPlayer & {
  botCount: number;
  botLevel: ScrabbleBotLevel;
  turnSeconds: number;
};

type ScrabblePreviewSeat = PreviewPlayer & {
  kind: "human" | "bot";
  connected: boolean;
  botLevel?: ScrabbleBotLevel;
  score: number;
  rackCount: number;
  isCurrent: boolean;
};

const scrabbleBoard = () =>
  Array.from({ length: 15 }, () =>
    Array.from({ length: 15 }, () => null as null),
  );

const scrabbleRack = () =>
  [
    { id: "preview-tile-1", letter: "A", value: 1, isBlank: false },
    { id: "preview-tile-2", letter: "E", value: 1, isBlank: false },
    { id: "preview-tile-3", letter: "I", value: 1, isBlank: false },
    { id: "preview-tile-4", letter: "O", value: 1, isBlank: false },
    { id: "preview-tile-5", letter: "R", value: 1, isBlank: false },
    { id: "preview-tile-6", letter: "S", value: 1, isBlank: false },
    { id: "preview-tile-7", letter: "T", value: 1, isBlank: false },
  ];

export const createScrabblePreviewSocket = (
  options: ScrabblePreviewOptions,
): WebSocket => {
  let status: "lobby" | "playing" | "finished" = "lobby";
  let botCount = Math.max(0, Math.min(7, Math.floor(options.botCount)));
  let botLevel = options.botLevel;
  let game: {
    board: ReturnType<typeof scrabbleBoard>;
    currentPlayerId: string;
    turnNumber: number;
    snapshots: {
      id: string;
      name: string;
      kind: "human" | "bot";
      connected: boolean;
      botLevel?: ScrabbleBotLevel;
      score: number;
      rackCount: number;
    }[];
  } | null = null;

  const seats = () => {
    const humans = [
      {
        id: options.id,
        name: options.name,
        kind: "human" as const,
        connected: true,
      },
    ];
    const bots = Array.from({ length: botCount }, (_, index) => ({
      id: `bot:${index + 1}`,
      name: `Bot ${index + 1}`,
      kind: "bot" as const,
      connected: true,
      botLevel,
    }));
    return [...humans, ...bots];
  };

  const start = () => {
    status = "playing";
    game = {
      board: scrabbleBoard(),
      currentPlayerId: options.id,
      turnNumber: 1,
      snapshots: seats().map((seat) => ({
        id: seat.id,
        name: seat.name,
        kind: seat.kind,
        connected: seat.connected,
        ...(seat.kind === "bot" ? { botLevel } : {}),
        score: 0,
        rackCount: 7,
      })),
    };
  };

  const view = () => {
    const currentId = game?.currentPlayerId ?? null;
    const players: ScrabblePreviewSeat[] = (game?.snapshots ?? seats()).map(
      (seat) => {
        const snapshot = game?.snapshots.find((item) => item.id === seat.id);
        return {
          id: seat.id,
          name: seat.name,
          kind: seat.kind,
          connected: seat.connected,
          ...(seat.kind === "bot"
            ? { botLevel: seat.botLevel ?? botLevel }
            : {}),
          score: snapshot?.score ?? 0,
          rackCount: snapshot?.rackCount ?? 0,
          isCurrent: game?.currentPlayerId === seat.id,
        };
      },
    );

    return {
      type: "room:state",
      status,
      hostId: options.id,
      maxPlayers: 8,
      botCount,
      botLevel,
      turnSeconds: options.turnSeconds,
      now: Date.now(),
      players,
      game: game
        ? {
            status: "playing",
            board: game.board,
            bagCount: 86,
            currentPlayerId: currentId,
            turnNumber: game.turnNumber,
            scorelessTurns: 0,
            maxScorelessTurns: 12,
            turnEndsAt: null,
            myRack: scrabbleRack(),
            moveLog: [],
            lastMove: null,
            result: null,
          }
        : null,
    };
  };

  return toWebSocket(
    new PreviewSocket(view, (message, update) => {
      switch (message.type) {
        case "room:configure": {
          if (message.botCount !== undefined) {
            botCount = Math.max(
              0,
              Math.min(7, Math.floor(Number(message.botCount))),
            );
          }
          if (
            message.botLevel === "easy" ||
            message.botLevel === "medium" ||
            message.botLevel === "hard"
          ) {
            botLevel = message.botLevel;
          }
          break;
        }
        case "game:start":
        case "game:restart":
          start();
          break;
        case "player:remove": {
          const target = String(message.playerId);
          if (target === options.id) break;
          if (game) {
            game.snapshots = game.snapshots.filter((seat) => seat.id !== target);
            game.turnNumber += 1;
            if (game.currentPlayerId === target) {
              game.currentPlayerId =
                game.snapshots[0]?.id ?? options.id;
            }
          } else {
            botCount = Math.max(0, botCount - 1);
          }
          break;
        }
        default:
          return;
      }
      update();
    }),
  );
};
