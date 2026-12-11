import type {
  BotLevel,
  GameResult,
} from "../../../shared/scrabble/index.mjs";

export type ScrabbleSession = {
  username: string;
  role: "teacher" | "student";
  studentId?: string;
  displayName: string;
  dashboardPath?: string;
};

export type TileView = {
  id: string;
  letter: string | null;
  value: number;
  isBlank: boolean;
};

export type BoardTileView = TileView & {
  letter: string;
};

export type BoardView = (BoardTileView | null)[][];

export type ScrabblePlayerView = {
  id: string;
  name: string;
  kind: "human" | "bot";
  connected: boolean;
  botLevel?: BotLevel;
  score: number;
  rackCount: number;
  isCurrent: boolean;
};

export type ScrabbleMove =
  | {
      type: "play";
      turnNumber: number;
      playerId: string;
      placements: { row: number; col: number; letter: string }[];
      words: {
        word: string;
        direction: "across" | "down";
        row: number;
        col: number;
        points: number;
      }[];
      score: number;
      bingo: number;
    }
  | {
      type: "exchange";
      turnNumber: number;
      playerId: string;
      returnedCount: number;
      drawnCount: number;
    }
  | {
      type: "pass";
      turnNumber: number;
      playerId: string;
    };

export type ScrabbleGameView = {
  status: "playing" | "finished";
  board: BoardView;
  bagCount: number;
  currentPlayerId: string | null;
  turnNumber: number;
  scorelessTurns: number;
  maxScorelessTurns: number;
  turnEndsAt: number | null;
  myRack: TileView[];
  moveLog: ScrabbleMove[];
  lastMove: ScrabbleMove | null;
  result: GameResult | null;
};

export type ScrabbleRoomView = {
  type: "room:state";
  status: "lobby" | "playing" | "finished";
  hostId: string;
  maxPlayers: number;
  botCount: number;
  botLevel: BotLevel;
  turnSeconds: number;
  now: number;
  players: ScrabblePlayerView[];
  game: ScrabbleGameView | null;
};

export type ScrabbleConnection =
  | "idle"
  | "connecting"
  | "reconnecting"
  | "connected";
