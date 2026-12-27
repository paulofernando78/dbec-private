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

import type {
  ActionResult,
  GameAction,
  GameState,
  Placement,
  WordIndex,
} from "../../shared/scrabble/index.mjs";
import {
  applyAction,
  chooseBotAction,
  createGame,
} from "../../shared/scrabble/index.mjs";
import { createStandardWordIndex } from "../../shared/scrabble/standard-lexicon.mjs";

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

let scrabbleWordIndex: WordIndex | null = null;
const getScrabbleWordIndex = () => {
  if (!scrabbleWordIndex) scrabbleWordIndex = createStandardWordIndex();
  return scrabbleWordIndex;
};

export const createScrabblePreviewSocket = (
  options: ScrabblePreviewOptions,
): WebSocket => {
  let status: "lobby" | "playing" | "finished" = "lobby";
  let botCount = Math.max(0, Math.min(7, Math.floor(options.botCount)));
  let botLevel = options.botLevel;
  let game: GameState | null = null;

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

  const runBotTurns = () => {
    if (!game) return;
    let turns = 0;

    while (
      status === "playing" &&
      game &&
      game.status === "playing" &&
      turns < 8
    ) {
      const current: GameState = game;
      const player = current.players[current.currentPlayerIndex];
      if (!player || player.kind !== "bot") break;

      const lexicon = getScrabbleWordIndex();
      const choice = chooseBotAction({
        state: current,
        wordIndex: lexicon,
        level: player.botLevel ?? botLevel,
        maxCandidates: 200,
        maxNodes: 20_000,
      });
      let result: ActionResult | null = choice
        ? applyAction({ state: current, action: choice.action, lexicon })
        : null;

      if (!result?.ok) {
        result = applyAction({
          state: current,
          action: {
            type: "pass",
            playerId: player.id,
            turnNumber: current.turnNumber,
          },
          lexicon,
        });
      }

      if (!result.ok) break;
      game = result.state;
      if (result.state.status === "finished") {
        status = "finished";
        break;
      }
      turns += 1;
    }
  };

  const start = () => {
    const seeds = seats();
    if (seeds.length < 2) return;
    game = createGame({
      players: seeds.map((seat) => ({
        id: seat.id,
        name: seat.name,
        kind: seat.kind,
        ...(seat.kind === "bot"
          ? { botLevel: seat.botLevel ?? botLevel }
          : {}),
      })),
      seed: `${Date.now()}-${Math.random()}`,
    });
    status = "playing";
    runBotTurns();
  };

  const view = () => {
    const currentPlayer = game?.players[game.currentPlayerIndex] ?? null;
    const players: ScrabblePreviewSeat[] = game
      ? game.players.map((player) => ({
          id: player.id,
          name: player.name,
          kind: player.kind,
          connected: true,
          ...(player.kind === "bot"
            ? { botLevel: player.botLevel ?? botLevel }
            : {}),
          score: player.score,
          rackCount: player.rack.length,
          isCurrent: currentPlayer?.id === player.id,
        }))
      : seats().map((seat) => ({
          id: seat.id,
          name: seat.name,
          kind: seat.kind,
          connected: true,
          ...(seat.kind === "bot"
            ? { botLevel: seat.botLevel ?? botLevel }
            : {}),
          score: 0,
          rackCount: 0,
          isCurrent: false,
        }));
    const viewer = game?.players.find((player) => player.id === options.id);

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
            status: game.status,
            board: game.board,
            bagCount: game.bag.length,
            currentPlayerId: currentPlayer?.id ?? null,
            turnNumber: game.turnNumber,
            scorelessTurns: game.scorelessTurns,
            maxScorelessTurns: game.maxScorelessTurns,
            turnEndsAt: null,
            myRack: viewer?.rack ?? [],
            moveLog: game.moveLog,
            lastMove: game.moveLog.at(-1) ?? null,
            result: game.result,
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
            const index = game.players.findIndex(
              (player) => player.id === target,
            );
            if (index === -1) break;
            const players = game.players.filter(
              (player) => player.id !== target,
            );
            let currentPlayerIndex = game.currentPlayerIndex;
            if (index < currentPlayerIndex) currentPlayerIndex -= 1;
            if (index === game.currentPlayerIndex && players.length) {
              currentPlayerIndex = index % players.length;
            }
            if (target.startsWith("bot:")) {
              botCount = Math.max(0, botCount - 1);
            }
            if (players.length < 2) {
              game = {
                ...game,
                players,
                currentPlayerIndex,
                status: "finished",
                result: {
                  reason: "forfeit",
                  winnerIds: players.map((player) => player.id),
                  scores: Object.fromEntries(
                    players.map((player) => [player.id, player.score]),
                  ),
                },
              };
              status = "finished";
            } else {
              game = {
                ...game,
                players,
                currentPlayerIndex,
                turnNumber: game.turnNumber + 1,
              };
              runBotTurns();
            }
          } else {
            botCount = Math.max(0, botCount - 1);
          }
          break;
        }
        case "play":
        case "exchange":
        case "pass": {
          if (!game || status !== "playing") break;
          const action: GameAction =
            message.type === "play"
              ? {
                  type: "play",
                  playerId: options.id,
                  turnNumber: Number(message.turnNumber),
                  placements: message.placements as Placement[],
                }
              : message.type === "exchange"
                ? {
                    type: "exchange",
                    playerId: options.id,
                    turnNumber: Number(message.turnNumber),
                    tileIds: message.tileIds as string[],
                  }
                : {
                    type: "pass",
                    playerId: options.id,
                    turnNumber: Number(message.turnNumber),
                  };
          const result = applyAction({
            state: game,
            action,
            lexicon: getScrabbleWordIndex(),
          });
          if (!result.ok) break;
          game = result.state;
          if (result.state.status === "finished") {
            status = "finished";
          } else {
            runBotTurns();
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
