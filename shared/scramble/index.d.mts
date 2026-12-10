export type Bonus = "DL" | "TL" | "DW" | "TW";

export interface Coord {
  readonly row: number;
  readonly col: number;
}

export interface Tile {
  readonly id: string;
  readonly letter: string | null;
  readonly value: number;
  readonly isBlank: boolean;
}

export interface PlacedTile extends Tile {
  readonly letter: string;
}

export interface Placement {
  readonly row: number;
  readonly col: number;
  readonly tile: PlacedTile;
}

export interface RngStep {
  readonly state: number;
  readonly value: number;
}

export interface ShuffleResult<T> {
  readonly items: T[];
  readonly state: number;
}

export const SCRAMBLE_SCHEMA_VERSION: number;

export const BOARD_SIZE: number;
export const CENTER_ROW: number;
export const CENTER_COL: number;
export const RACK_SIZE: number;
export const BINGO_BONUS: number;
export const DEFAULT_MAX_SCORELESS_TURNS: number;

export const TURN_SECONDS_BY_LEVEL: Readonly<Record<BotLevel, number>>;
export function turnSecondsForLevel(level: unknown): number;
export const MIN_PLAYERS: number;
export const MAX_PLAYERS: number;
export const LETTERS: string;
export const BLANK: string;

export const BONUS: Readonly<{
  DOUBLE_LETTER: "DL";
  TRIPLE_LETTER: "TL";
  DOUBLE_WORD: "DW";
  TRIPLE_WORD: "TW";
}>;

export const BONUS_LAYOUT: readonly (readonly (Bonus | null)[])[];
export const BONUS_COUNTS: Readonly<Record<Bonus, number>>;
export const CENTER: Readonly<Coord>;

export const TILE_DISTRIBUTION: Readonly<Record<string, number>>;
export const TILE_VALUES: Readonly<Record<string, number>>;
export const TILE_TOTAL: number;
export const TILE_POINTS_TOTAL: number;

export function isInsideBoard(row: number, col: number): boolean;
export function isBoardShapeValid(board: unknown): boolean;
export function isBoardEmpty(board: unknown): boolean;
export function cloneBoard(
  board: (PlacedTile | null)[][],
): (PlacedTile | null)[][];
export function cellKey(row: number, col: number): string;
export function isCenter(row: number, col: number): boolean;
export function getBonus(row: number, col: number): Bonus | null;
export function createEmptyBoard(): (PlacedTile | null)[][];

export function isValidLetter(letter: unknown): letter is string;
export function normalizeLetter(letter: unknown): string;
export function createTileBag(): Tile[];
export function toPlacedTile(tile: Tile, letter?: string | null): PlacedTile;
export function toRackTile(tile: PlacedTile): Tile;

export function normalizeSeed(seed: string | number): number;
export function createRngState(seed: string | number): number;
export function nextRandom(state: number): RngStep;
export function randomInt(state: number, maxExclusive: number): RngStep;
export function shuffle<T>(items: readonly T[], state: number): ShuffleResult<T>;

export interface DrawTilesResult {
  readonly bag: Tile[];
  readonly tiles: Tile[];
}

export interface RefillRackResult {
  readonly rack: Tile[];
  readonly bag: Tile[];
  readonly drawn: Tile[];
}

export interface TakeTilesResult {
  readonly rack: Tile[];
  readonly tiles: Tile[];
}

export interface ShuffleRackResult {
  readonly rack: Tile[];
  readonly rngState: number;
}

export interface ExchangeTilesInput {
  readonly rack: readonly Tile[];
  readonly bag: readonly Tile[];
  readonly tileIds: readonly string[];
  readonly rngState: number;
  readonly rackSize?: number;
}

export interface ExchangeTilesResult {
  readonly rack: Tile[];
  readonly bag: Tile[];
  readonly returned: Tile[];
  readonly drawn: Tile[];
  readonly rngState: number;
}

export interface CreateShuffledBagResult {
  readonly bag: Tile[];
  readonly rngState: number;
}

export interface TileConservationInspection {
  readonly total: number;
  readonly unique: number;
  readonly duplicateIds: string[];
}

export function createShuffledBag(rngState: number): CreateShuffledBagResult;
export function drawTiles(bag: readonly Tile[], count: number): DrawTilesResult;
export function refillRack(
  rack: readonly Tile[],
  bag: readonly Tile[],
  rackSize?: number,
): RefillRackResult;
export function takeTilesFromRack(
  rack: readonly Tile[],
  tileIds: readonly string[],
): TakeTilesResult;
export function addTilesToRack(
  rack: readonly Tile[],
  tiles: readonly Tile[],
): Tile[];
export function shuffleRack(
  rack: readonly Tile[],
  rngState: number,
): ShuffleRackResult;
export function exchangeTiles(input: ExchangeTilesInput): ExchangeTilesResult;
export function inspectTileConservation(
  collections: unknown,
): TileConservationInspection;
export function assertTileConservation(
  collections: unknown,
  expectedTotal?: number,
): TileConservationInspection;

export type ScrambleErrorCode =
  | "INVALID_BOARD"
  | "EMPTY_DRAFT"
  | "INVALID_PLACEMENT"
  | "OUT_OF_BOUNDS"
  | "OCCUPIED_CELL"
  | "DUPLICATE_COORDINATE"
  | "DUPLICATE_TILE"
  | "NOT_IN_LINE"
  | "GAP_IN_WORD"
  | "FIRST_MOVE_TOO_SHORT"
  | "FIRST_MOVE_MUST_COVER_CENTER"
  | "NOT_CONNECTED"
  | "NO_WORDS_FORMED"
  | "WORD_NOT_IN_LEXICON"
  | "INVALID_PLAYER_COUNT"
  | "DUPLICATE_PLAYER"
  | "INVALID_PLAYER"
  | "GAME_OVER"
  | "PLAYER_NOT_FOUND"
  | "NOT_YOUR_TURN"
  | "STALE_TURN"
  | "TILE_NOT_IN_RACK"
  | "INVALID_TILE"
  | "NO_TILES_SELECTED"
  | "EXCHANGE_NOT_ALLOWED"
  | "INVALID_ACTION";

export interface ScrambleFailure {
  readonly ok: false;
  readonly code: ScrambleErrorCode;
  readonly message: string;
  readonly details?: Readonly<Record<string, unknown>>;
}

export const SCRAMBLE_ERROR: Readonly<{
  INVALID_BOARD: "INVALID_BOARD";
  EMPTY_DRAFT: "EMPTY_DRAFT";
  INVALID_PLACEMENT: "INVALID_PLACEMENT";
  OUT_OF_BOUNDS: "OUT_OF_BOUNDS";
  OCCUPIED_CELL: "OCCUPIED_CELL";
  DUPLICATE_COORDINATE: "DUPLICATE_COORDINATE";
  DUPLICATE_TILE: "DUPLICATE_TILE";
  NOT_IN_LINE: "NOT_IN_LINE";
  GAP_IN_WORD: "GAP_IN_WORD";
  FIRST_MOVE_TOO_SHORT: "FIRST_MOVE_TOO_SHORT";
  FIRST_MOVE_MUST_COVER_CENTER: "FIRST_MOVE_MUST_COVER_CENTER";
  NOT_CONNECTED: "NOT_CONNECTED";
  NO_WORDS_FORMED: "NO_WORDS_FORMED";
  WORD_NOT_IN_LEXICON: "WORD_NOT_IN_LEXICON";
  INVALID_PLAYER_COUNT: "INVALID_PLAYER_COUNT";
  DUPLICATE_PLAYER: "DUPLICATE_PLAYER";
  INVALID_PLAYER: "INVALID_PLAYER";
  GAME_OVER: "GAME_OVER";
  PLAYER_NOT_FOUND: "PLAYER_NOT_FOUND";
  NOT_YOUR_TURN: "NOT_YOUR_TURN";
  STALE_TURN: "STALE_TURN";
  TILE_NOT_IN_RACK: "TILE_NOT_IN_RACK";
  INVALID_TILE: "INVALID_TILE";
  NO_TILES_SELECTED: "NO_TILES_SELECTED";
  EXCHANGE_NOT_ALLOWED: "EXCHANGE_NOT_ALLOWED";
  INVALID_ACTION: "INVALID_ACTION";
}>;

export function scrambleFailure(
  code: ScrambleErrorCode,
  details?: Readonly<Record<string, unknown>>,
): ScrambleFailure;

export interface GeometrySuccess {
  readonly ok: true;
  readonly axis: "across" | "down" | null;
  readonly start: Coord;
  readonly end: Coord;
}

export type GeometryResult = GeometrySuccess | ScrambleFailure;

export interface GeometryInput {
  readonly board: (PlacedTile | null)[][];
  readonly placements: readonly Placement[];
}

export function validateGeometry(input: GeometryInput): GeometryResult;

export function normalizeWord(value: unknown): string;
export function parseWordList(text: string): string[];

export interface WordChecker {
  hasWord(word: string): boolean;
}

export function createWordChecker(
  words: Iterable<string> | string,
): WordChecker;
export function createWordCheckerFromText(text: string): WordChecker;

export interface WordIndex extends WordChecker {
  hasPrefix(prefix: string): boolean;
  wordsWithPrefix(prefix: string): string[];
  readonly words: string[];
}

export function createWordIndex(words: Iterable<string> | string): WordIndex;

export interface WordCell {
  readonly row: number;
  readonly col: number;
  readonly tile: PlacedTile;
  readonly isNew: boolean;
}

export interface FormedWord {
  readonly direction: "across" | "down";
  readonly row: number;
  readonly col: number;
  readonly word: string;
  readonly cells: WordCell[];
  readonly newTileIds: string[];
}

export interface ExtractWordsInput {
  readonly board: (PlacedTile | null)[][];
  readonly placements: readonly Placement[];
}

export function buildProposedBoard(
  board: (PlacedTile | null)[][],
  placements: readonly Placement[],
): (PlacedTile | null)[][];

export function extractWords(input: ExtractWordsInput): FormedWord[];

export interface WordsSuccess {
  readonly ok: true;
  readonly words: FormedWord[];
}

export type WordsResult = WordsSuccess | ScrambleFailure;

export interface ValidateWordsInput {
  readonly words: readonly FormedWord[];
  readonly placements: readonly Placement[];
  readonly lexicon: WordChecker;
}

export function validateWords(input: ValidateWordsInput): WordsResult;

export interface ScoreCell extends WordCell {
  readonly value: number;
  readonly bonus: Bonus | null;
  readonly applied: boolean;
  readonly letterMultiplier: number;
  readonly points: number;
}

export interface ScoreWord {
  readonly direction: "across" | "down";
  readonly row: number;
  readonly col: number;
  readonly word: string;
  readonly cells: ScoreCell[];
  readonly newTileIds: string[];
  readonly letterPoints: number;
  readonly wordMultiplier: number;
  readonly points: number;
}

export interface ScoreBreakdown {
  readonly total: number;
  readonly bingo: number;
  readonly words: ScoreWord[];
}

export interface ScoreInput {
  readonly words: readonly FormedWord[];
  readonly placements: readonly Placement[];
}

export function scoreWords(input: ScoreInput): ScoreBreakdown;

export type PlayerKind = "human" | "bot";
export type BotLevel = "easy" | "medium" | "hard";
export type GameStatus = "playing" | "finished";

export interface PlayerSeed {
  readonly id: string;
  readonly name: string;
  readonly kind: PlayerKind;
  readonly botLevel?: BotLevel;
}

export interface Player {
  readonly id: string;
  readonly name: string;
  readonly kind: PlayerKind;
  readonly botLevel?: BotLevel;
  readonly rack: Tile[];
  readonly score: number;
}

export interface MoveLogPlacement {
  readonly row: number;
  readonly col: number;
  readonly letter: string;
}

export interface MoveLogWord {
  readonly word: string;
  readonly direction: "across" | "down";
  readonly row: number;
  readonly col: number;
  readonly points: number;
}

export type MoveLogEntry =
  | {
      readonly type: "play";
      readonly turnNumber: number;
      readonly playerId: string;
      readonly placements: MoveLogPlacement[];
      readonly words: MoveLogWord[];
      readonly score: number;
      readonly bingo: number;
    }
  | {
      readonly type: "exchange";
      readonly turnNumber: number;
      readonly playerId: string;
      readonly returnedCount: number;
      readonly drawnCount: number;
    }
  | {
      readonly type: "pass";
      readonly turnNumber: number;
      readonly playerId: string;
    };

export interface GameResult {
  readonly reason: "rack-empty" | "scoreless-turns" | "forfeit";
  readonly winnerIds: string[];
  readonly scores: Record<string, number>;
  readonly finisherId?: string;
}

export interface GameState {
  readonly schemaVersion: number;
  readonly seed: number;
  readonly rngState: number;
  readonly board: (PlacedTile | null)[][];
  readonly bag: Tile[];
  readonly players: Player[];
  readonly currentPlayerIndex: number;
  readonly status: GameStatus;
  readonly turnNumber: number;
  readonly scorelessTurns: number;
  readonly maxScorelessTurns: number;
  readonly moveLog: MoveLogEntry[];
  readonly result: GameResult | null;
}

export interface CreateGameOptions {
  readonly players: readonly PlayerSeed[];
  readonly seed: string | number;
  readonly maxScorelessTurns?: number;
}

export function createGame(options: CreateGameOptions): GameState;
export function rackValue(rack: readonly Tile[]): number;

export interface CreatePreviewStateInput {
  readonly board: (PlacedTile | null)[][];
  readonly playerId: string;
  readonly rack: readonly Tile[];
  readonly turnNumber?: number;
}

export function createPreviewState(
  input: CreatePreviewStateInput,
): GameState;

export interface AnalyzePlayInput {
  readonly state: GameState;
  readonly playerId: string;
  readonly placements: readonly Placement[];
  readonly lexicon: WordChecker;
}

export interface AnalyzePlaySuccess {
  readonly ok: true;
  readonly placements: Placement[];
  readonly words: FormedWord[];
  readonly score: ScoreBreakdown;
  readonly geometry: GeometrySuccess;
}

export type AnalyzePlayResult = AnalyzePlaySuccess | ScrambleFailure;

export function analyzePlay(input: AnalyzePlayInput): AnalyzePlayResult;

export type GameAction =
  | {
      readonly type: "play";
      readonly playerId: string;
      readonly turnNumber: number;
      readonly placements: readonly Placement[];
    }
  | {
      readonly type: "exchange";
      readonly playerId: string;
      readonly turnNumber: number;
      readonly tileIds: readonly string[];
    }
  | {
      readonly type: "pass";
      readonly playerId: string;
      readonly turnNumber: number;
    };

export type GameEvent =
  | {
      readonly type: "play";
      readonly playerId: string;
      readonly turnNumber: number;
      readonly words: ScoreWord[];
      readonly score: ScoreBreakdown;
      readonly nextPlayerId: string | null;
      readonly gameOver: boolean;
    }
  | {
      readonly type: "exchange";
      readonly playerId: string;
      readonly turnNumber: number;
      readonly returnedCount: number;
      readonly drawnCount: number;
      readonly nextPlayerId: string | null;
      readonly gameOver: boolean;
    }
  | {
      readonly type: "pass";
      readonly playerId: string;
      readonly turnNumber: number;
      readonly nextPlayerId: string | null;
      readonly gameOver: boolean;
    };

export interface ActionResultSuccess {
  readonly ok: true;
  readonly state: GameState;
  readonly events: GameEvent;
}

export type ActionResult = ActionResultSuccess | ScrambleFailure;

export interface ApplyActionInput {
  readonly state: GameState;
  readonly action: GameAction;
  readonly lexicon: WordChecker;
}

export function applyAction(input: ApplyActionInput): ActionResult;

export interface BotCandidate {
  readonly placements: Placement[];
  readonly analysis: AnalyzePlaySuccess;
}

export interface GenerateBotCandidatesInput {
  readonly state: GameState;
  readonly wordIndex: WordIndex;
  readonly maxCandidates?: number;
  readonly maxNodes?: number;
}

export function generateBotCandidates(
  input: GenerateBotCandidatesInput,
): BotCandidate[];

export interface BotChoice {
  readonly action: GameAction;
  readonly candidates: number;
  readonly level: BotLevel;
}

export interface ChooseBotActionInput {
  readonly state: GameState;
  readonly wordIndex: WordIndex;
  readonly level?: BotLevel;
  readonly maxCandidates?: number;
  readonly maxNodes?: number;
}

export function chooseBotAction(
  input: ChooseBotActionInput,
): BotChoice | null;

export type RoomStatus = "lobby" | "playing" | "finished";

export interface RoomSeat {
  readonly id: string;
  readonly name: string;
  readonly kind: PlayerKind;
  readonly connected: boolean;
  readonly botLevel?: BotLevel;
}

export interface RoomState {
  readonly status: RoomStatus;
  readonly hostId: string;
  readonly maxPlayers: number;
  readonly botLevel: BotLevel;
  readonly turnSeconds: number;
  readonly seats: RoomSeat[];
  readonly game: GameState | null;
}

export const ROOM_STATUS: Readonly<{
  LOBBY: "lobby";
  PLAYING: "playing";
  FINISHED: "finished";
}>;

export const ROOM_BOT_LEVELS: readonly BotLevel[];

export function normalizeRoomBotLevel(value: unknown): BotLevel;
export function findSeat(
  room: RoomState,
  playerId: string,
): RoomSeat | null;
export function botCountOf(room: RoomState): number;

export interface CreateLobbyRoomInput {
  readonly host: { readonly id: string; readonly name: string };
  readonly botCount?: number;
  readonly botLevel?: BotLevel;
  readonly maxPlayers?: number;
}

export function createLobbyRoom(input: CreateLobbyRoomInput): RoomState;

export type RoomMutation =
  | { readonly ok: true; readonly room: RoomState }
  | {
      readonly ok: false;
      readonly code: string;
      readonly maxBots?: number;
    };

export function addHumanSeat(
  room: RoomState,
  player: { readonly id: string; readonly name: string },
): RoomMutation;

export function removeHumanSeat(
  room: RoomState,
  playerId: string,
): RoomMutation;

export function configureBots(
  room: RoomState,
  botCount: number,
  botLevel: BotLevel,
): RoomMutation;

export function canStartGame(room: RoomState): boolean;
export function seatPlayerSeeds(room: RoomState): PlayerSeed[];
export function isBotControlled(
  room: RoomState,
  playerId: string,
): boolean;
export function humanSeatCount(room: RoomState): number;
