import { createEmptyBoard } from "./board.mjs";
import {
  DEFAULT_MAX_SCORELESS_TURNS,
  MAX_PLAYERS,
  MIN_PLAYERS,
  RACK_SIZE,
  SCRAMBLE_SCHEMA_VERSION,
} from "./constants.mjs";
import { SCRAMBLE_ERROR, scrambleFailure } from "./errors.mjs";
import { validateGeometry } from "./geometry.mjs";
import {
  createShuffledBag,
  exchangeTiles,
  refillRack,
  takeTilesFromRack,
} from "./rack.mjs";
import { createRngState } from "./rng.mjs";
import { scoreWords } from "./scoring.mjs";
import { toPlacedTile } from "./tiles.mjs";
import {
  buildProposedBoard,
  extractWords,
  validateWords,
} from "./words.mjs";

const PLAYER_KINDS = new Set(["human", "bot"]);
const BOT_LEVELS = new Set(["easy", "medium", "hard"]);
const MAX_MOVE_LOG = 60;

const fail = (code, details) => scrambleFailure(code, details);

const currentPlayerOf = (state) =>
  state.players[state.currentPlayerIndex] ?? null;

const nextPlayerIndex = (state) =>
  (state.currentPlayerIndex + 1) % state.players.length;

const normalizePlayer = (player, index) => {
  if (!player || typeof player !== "object") {
    throw new TypeError(`Scramble: jogador ${index + 1} inválido.`);
  }
  if (typeof player.id !== "string" || !player.id.trim()) {
    throw new TypeError(`Scramble: o jogador ${index + 1} precisa de um ID.`);
  }
  if (typeof player.name !== "string" || !player.name.trim()) {
    throw new TypeError(`Scramble: o jogador ${index + 1} precisa de um nome.`);
  }
  if (!PLAYER_KINDS.has(player.kind)) {
    throw new TypeError(
      `Scramble: o jogador ${index + 1} precisa ser human ou bot.`,
    );
  }
  if (
    player.botLevel !== undefined &&
    !BOT_LEVELS.has(player.botLevel)
  ) {
    throw new TypeError(
      `Scramble: nível de bot inválido para ${player.name}.`,
    );
  }

  return {
    id: player.id,
    name: player.name.trim(),
    kind: player.kind,
    ...(player.kind === "bot" && player.botLevel
      ? { botLevel: player.botLevel }
      : {}),
    rack: [],
    score: 0,
  };
};

export const rackValue = (rack) =>
  rack.reduce((total, tile) => total + tile.value, 0);

// Estado mínimo para a prévia local da jogada. O cliente só conhece o próprio
// rack e o tabuleiro; analyzePlay não precisa do saco nem dos outros racks.
export const createPreviewState = ({
  board,
  playerId,
  rack,
  turnNumber = 1,
}) => ({
  schemaVersion: SCRAMBLE_SCHEMA_VERSION,
  seed: 0,
  rngState: 0,
  board,
  bag: [],
  players: [
    {
      id: playerId,
      name: "Preview",
      kind: "human",
      rack,
      score: 0,
    },
  ],
  currentPlayerIndex: 0,
  status: "playing",
  turnNumber,
  scorelessTurns: 0,
  maxScorelessTurns: DEFAULT_MAX_SCORELESS_TURNS,
  moveLog: [],
  result: null,
});

export const createGame = ({
  players,
  seed,
  maxScorelessTurns = DEFAULT_MAX_SCORELESS_TURNS,
}) => {
  if (
    !Array.isArray(players) ||
    players.length < MIN_PLAYERS ||
    players.length > MAX_PLAYERS
  ) {
    throw new RangeError(
      `Scramble: a partida precisa de ${MIN_PLAYERS} a ${MAX_PLAYERS} jogadores.`,
    );
  }
  if (!Number.isInteger(maxScorelessTurns) || maxScorelessTurns < 1) {
    throw new RangeError(
      "Scramble: maxScorelessTurns precisa ser um inteiro positivo.",
    );
  }
  if (typeof seed !== "string" && typeof seed !== "number") {
    throw new TypeError("Scramble: informe uma seed para a partida.");
  }

  const normalizedPlayers = players.map(normalizePlayer);
  const playerIds = new Set();
  for (const player of normalizedPlayers) {
    if (playerIds.has(player.id)) {
      throw new Error(`Scramble: jogador duplicado: ${player.id}.`);
    }
    playerIds.add(player.id);
  }

  const initialRng = createRngState(seed);
  const shuffled = createShuffledBag(initialRng);
  let bag = shuffled.bag;

  const seatedPlayers = normalizedPlayers.map((player) => {
    const refill = refillRack([], bag);
    bag = refill.bag;
    return { ...player, rack: refill.rack };
  });

  return {
    schemaVersion: SCRAMBLE_SCHEMA_VERSION,
    seed: initialRng,
    rngState: shuffled.rngState,
    board: createEmptyBoard(),
    bag,
    players: seatedPlayers,
    currentPlayerIndex: 0,
    status: "playing",
    turnNumber: 1,
    scorelessTurns: 0,
    maxScorelessTurns,
    moveLog: [],
    result: null,
  };
};

const normalizePlacements = (state, placements) => {
  if (!Array.isArray(placements) || placements.length === 0) {
    return fail(SCRAMBLE_ERROR.EMPTY_DRAFT);
  }

  const player = currentPlayerOf(state);
  const rackById = new Map(player.rack.map((tile) => [tile.id, tile]));
  const seenTileIds = new Set();
  const normalized = [];

  for (const placement of placements) {
    if (
      !placement ||
      typeof placement !== "object" ||
      !Number.isInteger(placement.row) ||
      !Number.isInteger(placement.col) ||
      !placement.tile ||
      typeof placement.tile !== "object"
    ) {
      return fail(SCRAMBLE_ERROR.INVALID_PLACEMENT);
    }

    const tileId = placement.tile.id;
    if (typeof tileId !== "string") {
      return fail(SCRAMBLE_ERROR.INVALID_PLACEMENT);
    }
    if (seenTileIds.has(tileId)) {
      return fail(SCRAMBLE_ERROR.DUPLICATE_TILE, { tileId });
    }
    seenTileIds.add(tileId);

    const rackTile = rackById.get(tileId);
    if (!rackTile) {
      return fail(SCRAMBLE_ERROR.TILE_NOT_IN_RACK, { tileId });
    }

    const requestedLetter =
      typeof placement.tile.letter === "string"
        ? placement.tile.letter
        : rackTile.letter;

    let placedTile;
    try {
      placedTile = toPlacedTile(rackTile, requestedLetter);
    } catch {
      return fail(SCRAMBLE_ERROR.INVALID_TILE, { tileId });
    }

    normalized.push({
      row: placement.row,
      col: placement.col,
      tile: placedTile,
    });
  }

  return { ok: true, placements: normalized };
};

// Prévia e commit passam por aqui. A prévia do cliente pode chamar esta função
// com o próprio rack; o servidor chama de novo antes de aceitar a jogada.
export const analyzePlay = ({ state, playerId, placements, lexicon }) => {
  if (state.status !== "playing") {
    return fail(SCRAMBLE_ERROR.GAME_OVER);
  }

  const player = currentPlayerOf(state);
  if (!player) return fail(SCRAMBLE_ERROR.PLAYER_NOT_FOUND);
  if (player.id !== playerId) return fail(SCRAMBLE_ERROR.NOT_YOUR_TURN);

  const normalized = normalizePlacements(state, placements);
  if (!normalized.ok) return normalized;

  const geometry = validateGeometry({
    board: state.board,
    placements: normalized.placements,
  });
  if (!geometry.ok) return geometry;

  const words = extractWords({
    board: state.board,
    placements: normalized.placements,
  });
  const wordsResult = validateWords({
    words,
    placements: normalized.placements,
    lexicon,
  });
  if (!wordsResult.ok) return wordsResult;

  const score = scoreWords({
    words: wordsResult.words,
    placements: normalized.placements,
  });

  return {
    ok: true,
    placements: normalized.placements,
    words: wordsResult.words,
    score,
    geometry,
  };
};

const finishGame = (state, reason, finisherId) => {
  const finisherRackBonus =
    reason === "rack-empty"
      ? state.players
          .filter((player) => player.id !== finisherId)
          .reduce((total, player) => total + rackValue(player.rack), 0)
      : 0;

  const players = state.players.map((player) => {
    const penalty = rackValue(player.rack);

    if (reason === "rack-empty" && player.id === finisherId) {
      return { ...player, score: player.score + finisherRackBonus };
    }

    return { ...player, score: player.score - penalty };
  });

  const scores = Object.fromEntries(
    players.map((player) => [player.id, player.score]),
  );
  const bestScore = Math.max(...players.map((player) => player.score));
  const winnerIds = players
    .filter((player) => player.score === bestScore)
    .map((player) => player.id);

  return {
    ...state,
    players,
    status: "finished",
    result: {
      reason,
      winnerIds,
      scores,
      ...(finisherId ? { finisherId } : {}),
    },
  };
};

const finishIfNeeded = (state, finisherId) => {
  if (finisherId) {
    const finisher = state.players.find(
      (player) => player.id === finisherId,
    );
    if (state.bag.length === 0 && finisher?.rack.length === 0) {
      return finishGame(state, "rack-empty", finisherId);
    }
  }

  if (state.scorelessTurns >= state.maxScorelessTurns) {
    return finishGame(state, "scoreless-turns");
  }

  return state;
};

const commitPlay = (state, analysis) => {
  const player = currentPlayerOf(state);

  let taken;
  try {
    taken = takeTilesFromRack(
      player.rack,
      analysis.placements.map((placement) => placement.tile.id),
    );
  } catch {
    return fail(SCRAMBLE_ERROR.INVALID_TILE);
  }

  const refilled = refillRack(taken.rack, state.bag);
  const nextBoard = buildProposedBoard(state.board, analysis.placements);
  const earned = analysis.score.total;
  const nextPlayers = state.players.map((candidate, index) =>
    index === state.currentPlayerIndex
      ? {
          ...candidate,
          rack: refilled.rack,
          score: candidate.score + earned,
        }
      : candidate,
  );
  const scorelessTurns =
    earned > 0 ? 0 : state.scorelessTurns + 1;

  const log = {
    type: "play",
    turnNumber: state.turnNumber,
    playerId: player.id,
    placements: analysis.placements.map((placement) => ({
      row: placement.row,
      col: placement.col,
      letter: placement.tile.letter,
    })),
    words: analysis.score.words.map((word) => ({
      word: word.word,
      direction: word.direction,
      row: word.row,
      col: word.col,
      points: word.points,
    })),
    score: earned,
    bingo: analysis.score.bingo,
  };

  let nextState = {
    ...state,
    board: nextBoard,
    bag: refilled.bag,
    players: nextPlayers,
    currentPlayerIndex: nextPlayerIndex(state),
    turnNumber: state.turnNumber + 1,
    scorelessTurns,
    moveLog: [...state.moveLog, log].slice(-MAX_MOVE_LOG),
  };

  nextState = finishIfNeeded(nextState, player.id);

  return {
    ok: true,
    state: nextState,
    events: {
      type: "play",
      playerId: player.id,
      turnNumber: state.turnNumber,
      words: analysis.score.words,
      score: analysis.score,
      nextPlayerId:
        nextState.players[nextState.currentPlayerIndex]?.id ?? null,
      gameOver: nextState.status === "finished",
    },
  };
};

const commitExchange = (state, action) => {
  if (state.bag.length < RACK_SIZE) {
    return fail(SCRAMBLE_ERROR.EXCHANGE_NOT_ALLOWED, {
      bag: state.bag.length,
      required: RACK_SIZE,
    });
  }
  if (!Array.isArray(action.tileIds) || action.tileIds.length === 0) {
    return fail(SCRAMBLE_ERROR.NO_TILES_SELECTED);
  }

  const player = currentPlayerOf(state);
  let exchanged;
  try {
    exchanged = exchangeTiles({
      rack: player.rack,
      bag: state.bag,
      tileIds: action.tileIds,
      rngState: state.rngState,
    });
  } catch {
    return fail(SCRAMBLE_ERROR.INVALID_TILE);
  }

  const nextPlayers = state.players.map((candidate, index) =>
    index === state.currentPlayerIndex
      ? { ...candidate, rack: exchanged.rack }
      : candidate,
  );

  const log = {
    type: "exchange",
    turnNumber: state.turnNumber,
    playerId: player.id,
    returnedCount: exchanged.returned.length,
    drawnCount: exchanged.drawn.length,
  };

  let nextState = {
    ...state,
    bag: exchanged.bag,
    players: nextPlayers,
    rngState: exchanged.rngState,
    currentPlayerIndex: nextPlayerIndex(state),
    turnNumber: state.turnNumber + 1,
    scorelessTurns: state.scorelessTurns + 1,
    moveLog: [...state.moveLog, log].slice(-MAX_MOVE_LOG),
  };

  nextState = finishIfNeeded(nextState);

  return {
    ok: true,
    state: nextState,
    events: {
      type: "exchange",
      playerId: player.id,
      turnNumber: state.turnNumber,
      returnedCount: exchanged.returned.length,
      drawnCount: exchanged.drawn.length,
      nextPlayerId:
        nextState.players[nextState.currentPlayerIndex]?.id ?? null,
      gameOver: nextState.status === "finished",
    },
  };
};

const commitPass = (state) => {
  const player = currentPlayerOf(state);
  const log = {
    type: "pass",
    turnNumber: state.turnNumber,
    playerId: player.id,
  };

  let nextState = {
    ...state,
    currentPlayerIndex: nextPlayerIndex(state),
    turnNumber: state.turnNumber + 1,
    scorelessTurns: state.scorelessTurns + 1,
    moveLog: [...state.moveLog, log].slice(-MAX_MOVE_LOG),
  };

  nextState = finishIfNeeded(nextState);

  return {
    ok: true,
    state: nextState,
    events: {
      type: "pass",
      playerId: player.id,
      turnNumber: state.turnNumber,
      nextPlayerId:
        nextState.players[nextState.currentPlayerIndex]?.id ?? null,
      gameOver: nextState.status === "finished",
    },
  };
};

export const applyAction = ({ state, action, lexicon }) => {
  if (!action || typeof action !== "object" || typeof action.type !== "string") {
    return fail(SCRAMBLE_ERROR.INVALID_ACTION);
  }
  if (state.status !== "playing") {
    return fail(SCRAMBLE_ERROR.GAME_OVER);
  }
  if (
    !Number.isInteger(action.turnNumber) ||
    action.turnNumber !== state.turnNumber
  ) {
    return fail(SCRAMBLE_ERROR.STALE_TURN, {
      expected: state.turnNumber,
      received: action.turnNumber,
    });
  }

  const player = currentPlayerOf(state);
  if (!player) return fail(SCRAMBLE_ERROR.PLAYER_NOT_FOUND);
  if (action.playerId !== player.id) {
    return fail(SCRAMBLE_ERROR.NOT_YOUR_TURN);
  }

  switch (action.type) {
    case "play": {
      const analysis = analyzePlay({
        state,
        playerId: action.playerId,
        placements: action.placements,
        lexicon,
      });
      if (!analysis.ok) return analysis;
      return commitPlay(state, analysis);
    }
    case "exchange":
      return commitExchange(state, action);
    case "pass":
      return commitPass(state);
    default:
      return fail(SCRAMBLE_ERROR.INVALID_ACTION);
  }
};
