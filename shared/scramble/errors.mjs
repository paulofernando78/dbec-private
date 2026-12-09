// Códigos estáveis para o cliente e o servidor falarem a mesma língua. A UI
// pode traduzir o código; o texto em inglês é só o fallback.
export const SCRAMBLE_ERROR = Object.freeze({
  INVALID_BOARD: "INVALID_BOARD",
  EMPTY_DRAFT: "EMPTY_DRAFT",
  INVALID_PLACEMENT: "INVALID_PLACEMENT",
  OUT_OF_BOUNDS: "OUT_OF_BOUNDS",
  OCCUPIED_CELL: "OCCUPIED_CELL",
  DUPLICATE_COORDINATE: "DUPLICATE_COORDINATE",
  DUPLICATE_TILE: "DUPLICATE_TILE",
  NOT_IN_LINE: "NOT_IN_LINE",
  GAP_IN_WORD: "GAP_IN_WORD",
  FIRST_MOVE_TOO_SHORT: "FIRST_MOVE_TOO_SHORT",
  FIRST_MOVE_MUST_COVER_CENTER: "FIRST_MOVE_MUST_COVER_CENTER",
  NOT_CONNECTED: "NOT_CONNECTED",
  NO_WORDS_FORMED: "NO_WORDS_FORMED",
  WORD_NOT_IN_LEXICON: "WORD_NOT_IN_LEXICON",
  INVALID_PLAYER_COUNT: "INVALID_PLAYER_COUNT",
  DUPLICATE_PLAYER: "DUPLICATE_PLAYER",
  INVALID_PLAYER: "INVALID_PLAYER",
  GAME_OVER: "GAME_OVER",
  PLAYER_NOT_FOUND: "PLAYER_NOT_FOUND",
  NOT_YOUR_TURN: "NOT_YOUR_TURN",
  STALE_TURN: "STALE_TURN",
  TILE_NOT_IN_RACK: "TILE_NOT_IN_RACK",
  INVALID_TILE: "INVALID_TILE",
  NO_TILES_SELECTED: "NO_TILES_SELECTED",
  EXCHANGE_NOT_ALLOWED: "EXCHANGE_NOT_ALLOWED",
  INVALID_ACTION: "INVALID_ACTION",
});

const MESSAGES = Object.freeze({
  [SCRAMBLE_ERROR.INVALID_BOARD]: "The board is invalid.",
  [SCRAMBLE_ERROR.EMPTY_DRAFT]: "Place at least one tile.",
  [SCRAMBLE_ERROR.INVALID_PLACEMENT]: "One of the tiles is invalid.",
  [SCRAMBLE_ERROR.OUT_OF_BOUNDS]: "That square is outside the board.",
  [SCRAMBLE_ERROR.OCCUPIED_CELL]: "That square is already occupied.",
  [SCRAMBLE_ERROR.DUPLICATE_COORDINATE]:
    "You cannot place two tiles on the same square.",
  [SCRAMBLE_ERROR.DUPLICATE_TILE]: "You cannot use the same tile twice.",
  [SCRAMBLE_ERROR.NOT_IN_LINE]:
    "All tiles must be placed in one row or one column.",
  [SCRAMBLE_ERROR.GAP_IN_WORD]: "The word cannot have empty squares.",
  [SCRAMBLE_ERROR.FIRST_MOVE_TOO_SHORT]:
    "The first word must use at least two tiles.",
  [SCRAMBLE_ERROR.FIRST_MOVE_MUST_COVER_CENTER]:
    "The first word must cover the center square.",
  [SCRAMBLE_ERROR.NOT_CONNECTED]:
    "The word must connect to tiles already on the board.",
  [SCRAMBLE_ERROR.NO_WORDS_FORMED]:
    "That move does not form a word.",
  [SCRAMBLE_ERROR.WORD_NOT_IN_LEXICON]:
    "One of the words is not in the dictionary.",
  [SCRAMBLE_ERROR.INVALID_PLAYER_COUNT]:
    "The game needs two to four players.",
  [SCRAMBLE_ERROR.DUPLICATE_PLAYER]: "Each player must be unique.",
  [SCRAMBLE_ERROR.INVALID_PLAYER]: "One of the players is invalid.",
  [SCRAMBLE_ERROR.GAME_OVER]: "The game is over.",
  [SCRAMBLE_ERROR.PLAYER_NOT_FOUND]: "Player not found.",
  [SCRAMBLE_ERROR.NOT_YOUR_TURN]: "It is not your turn.",
  [SCRAMBLE_ERROR.STALE_TURN]: "That move belongs to an older turn.",
  [SCRAMBLE_ERROR.TILE_NOT_IN_RACK]: "That tile is not in your rack.",
  [SCRAMBLE_ERROR.INVALID_TILE]: "That tile is invalid.",
  [SCRAMBLE_ERROR.NO_TILES_SELECTED]: "Choose at least one tile.",
  [SCRAMBLE_ERROR.EXCHANGE_NOT_ALLOWED]:
    "You cannot exchange tiles when the bag has fewer than seven tiles.",
  [SCRAMBLE_ERROR.INVALID_ACTION]: "Invalid action.",
});

export const scrambleFailure = (code, details) =>
  Object.freeze({
    ok: false,
    code,
    message: MESSAGES[code] ?? "Invalid move.",
    ...(details === undefined ? {} : { details }),
  });
