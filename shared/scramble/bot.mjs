import { isBoardEmpty, isInsideBoard } from "./board.mjs";
import {
  BOARD_SIZE,
  CENTER_COL,
  CENTER_ROW,
  LETTERS,
  RACK_SIZE,
} from "./constants.mjs";
import { analyzePlay, rackValue } from "./engine.mjs";
import { nextRandom } from "./rng.mjs";
import { toPlacedTile } from "./tiles.mjs";

const ALPHABET = [...LETTERS];
const DIRECTIONS = Object.freeze([
  Object.freeze({ direction: "across", rowStep: 0, colStep: 1 }),
  Object.freeze({ direction: "down", rowStep: 1, colStep: 0 }),
]);

const currentPlayerOf = (state) =>
  state.players[state.currentPlayerIndex];

const hasNeighborTile = (board, row, col) =>
  [
    [-1, 0],
    [1, 0],
    [0, -1],
    [0, 1],
  ].some(([rowOffset, colOffset]) => {
    const nextRow = row + rowOffset;
    const nextCol = col + colOffset;
    return isInsideBoard(nextRow, nextCol) && Boolean(board[nextRow][nextCol]);
  });

const addSpan = (spans, board, rackLength, direction, startRow, startCol, length) => {
  const { rowStep, colStep } = DIRECTIONS.find(
    (candidate) => candidate.direction === direction,
  );
  const endRow = startRow + rowStep * (length - 1);
  const endCol = startCol + colStep * (length - 1);

  if (
    !isInsideBoard(startRow, startCol) ||
    !isInsideBoard(endRow, endCol) ||
    length < 2 ||
    length > BOARD_SIZE
  ) {
    return;
  }

  // A palavra precisa ser maximal: se houver peça imediatamente antes do
  // início ou depois do fim, ela pertence à palavra e outro span a cobre.
  if (
    isInsideBoard(startRow - rowStep, startCol - colStep) &&
    board[startRow - rowStep][startCol - colStep]
  ) {
    return;
  }
  if (
    isInsideBoard(endRow + rowStep, endCol + colStep) &&
    board[endRow + rowStep][endCol + colStep]
  ) {
    return;
  }

  const positions = [];
  let emptyCount = 0;

  for (let offset = 0; offset < length; offset += 1) {
    const row = startRow + rowStep * offset;
    const col = startCol + colStep * offset;
    const tile = board[row][col];

    if (tile) {
      if (typeof tile.letter !== "string") return;
      positions.push({ row, col, fixed: tile.letter });
    } else {
      emptyCount += 1;
      positions.push({ row, col, fixed: null });
    }
  }

  if (emptyCount === 0 || emptyCount > rackLength) return;

  const key = `${direction}:${startRow}:${startCol}:${length}`;
  if (!spans.has(key)) spans.set(key, { direction, positions });
};

const collectSpans = (state) => {
  const board = state.board;
  const rackLength = currentPlayerOf(state).rack.length;
  const spans = new Map();

  if (isBoardEmpty(board)) {
    for (let start = 0; start <= CENTER_COL; start += 1) {
      for (let length = 2; length <= Math.min(RACK_SIZE, BOARD_SIZE - start); length += 1) {
        if (CENTER_COL >= start && CENTER_COL < start + length) {
          addSpan(spans, board, rackLength, "across", CENTER_ROW, start, length);
        }
      }
    }
    for (let start = 0; start <= CENTER_ROW; start += 1) {
      for (let length = 2; length <= Math.min(RACK_SIZE, BOARD_SIZE - start); length += 1) {
        if (CENTER_ROW >= start && CENTER_ROW < start + length) {
          addSpan(spans, board, rackLength, "down", start, CENTER_COL, length);
        }
      }
    }
    return [...spans.values()];
  }

  for (let row = 0; row < BOARD_SIZE; row += 1) {
    for (let col = 0; col < BOARD_SIZE; col += 1) {
      if (board[row][col] || !hasNeighborTile(board, row, col)) continue;

      for (const { direction } of DIRECTIONS) {
        const anchorIndex = direction === "across" ? col : row;

        for (let start = 0; start <= anchorIndex; start += 1) {
          for (let length = 2; length <= BOARD_SIZE - start; length += 1) {
            if (anchorIndex < start || anchorIndex >= start + length) continue;

            if (direction === "across") {
              addSpan(spans, board, rackLength, direction, row, start, length);
            } else {
              addSpan(spans, board, rackLength, direction, start, col, length);
            }
          }
        }
      }
    }
  }

  return [...spans.values()];
};

const fillSpan = ({
  state,
  player,
  span,
  wordIndex,
  candidates,
  seen,
  budget,
  maxCandidates,
  maxNodes,
}) => {
  const rack = player.rack;
  const used = new Array(rack.length).fill(false);
  const chosen = [];

  const walk = (positionIndex, prefix) => {
    if (budget.stopped) return;

    budget.nodes += 1;
    if (budget.nodes > maxNodes) {
      budget.stopped = true;
      return;
    }

    if (positionIndex === span.positions.length) {
      if (!wordIndex.hasWord(prefix)) return;

      const placements = chosen.map((placement) => ({
        row: placement.row,
        col: placement.col,
        tile: placement.tile,
      }));
      const analysis = analyzePlay({
        state,
        playerId: player.id,
        placements,
        lexicon: wordIndex,
      });

      if (!analysis.ok) return;

      const signature = analysis.placements
        .map(
          (placement) =>
            `${placement.row}:${placement.col}:${placement.tile.letter}`,
        )
        .sort()
        .join("|");

      if (!seen.has(signature)) {
        seen.add(signature);
        candidates.push({
          placements: analysis.placements,
          analysis,
        });
      }

      if (candidates.length >= maxCandidates) budget.stopped = true;
      return;
    }

    const position = span.positions[positionIndex];

    if (position.fixed) {
      const nextPrefix = prefix + position.fixed;
      if (wordIndex.hasPrefix(nextPrefix)) {
        walk(positionIndex + 1, nextPrefix);
      }
      return;
    }

    const triedLetters = new Set();

    for (let index = 0; index < rack.length; index += 1) {
      if (used[index]) continue;
      const tile = rack[index];

      if (tile.isBlank) {
        for (const letter of ALPHABET) {
          const nextPrefix = prefix + letter;
          if (!wordIndex.hasPrefix(nextPrefix)) continue;

          used[index] = true;
          chosen.push({
            row: position.row,
            col: position.col,
            tile: toPlacedTile(tile, letter),
          });
          walk(positionIndex + 1, nextPrefix);
          chosen.pop();
          used[index] = false;

          if (budget.stopped) return;
        }
        continue;
      }

      // Duas peças iguais produzem a mesma palavra; não precisa ramificar.
      if (triedLetters.has(tile.letter)) continue;
      triedLetters.add(tile.letter);

      const nextPrefix = prefix + tile.letter;
      if (!wordIndex.hasPrefix(nextPrefix)) continue;

      used[index] = true;
      chosen.push({
        row: position.row,
        col: position.col,
        tile: toPlacedTile(tile, tile.letter),
      });
      walk(positionIndex + 1, nextPrefix);
      chosen.pop();
      used[index] = false;

      if (budget.stopped) return;
    }
  };

  walk(0, "");
};

export const generateBotCandidates = ({
  state,
  wordIndex,
  maxCandidates = 800,
  maxNodes = 120000,
}) => {
  if (!wordIndex || typeof wordIndex.hasPrefix !== "function") {
    throw new TypeError("Scramble: o bot precisa de um WordIndex.");
  }

  const player = currentPlayerOf(state);
  const candidates = [];
  const seen = new Set();
  const budget = { nodes: 0, stopped: false };

  for (const span of collectSpans(state)) {
    fillSpan({
      state,
      player,
      span,
      wordIndex,
      candidates,
      seen,
      budget,
      maxCandidates,
      maxNodes,
    });

    if (budget.stopped) break;
  }

  return candidates;
};

const remainingRackValue = (player, candidate) => {
  const usedIds = new Set(
    candidate.placements.map((placement) => placement.tile.id),
  );
  return rackValue(
    player.rack.filter((tile) => !usedIds.has(tile.id)),
  );
};

const fallbackAction = (state, player) => {
  if (state.bag.length >= RACK_SIZE && player.rack.length > 0) {
    const tileIds = [...player.rack]
      .sort(
        (left, right) =>
          left.value - right.value || left.id.localeCompare(right.id),
      )
      .slice(0, Math.min(3, player.rack.length))
      .map((tile) => tile.id);

    return {
      type: "exchange",
      playerId: player.id,
      turnNumber: state.turnNumber,
      tileIds,
    };
  }

  return {
    type: "pass",
    playerId: player.id,
    turnNumber: state.turnNumber,
  };
};

export const chooseBotAction = ({
  state,
  wordIndex,
  level = "medium",
  maxCandidates = 800,
  maxNodes = 120000,
}) => {
  if (state.status !== "playing") return null;

  const player = currentPlayerOf(state);
  const candidates = generateBotCandidates({
    state,
    wordIndex,
    maxCandidates,
    maxNodes,
  });

  if (candidates.length === 0) {
    return {
      action: fallbackAction(state, player),
      candidates: 0,
      level,
    };
  }

  const sorted = [...candidates].sort((left, right) => {
    const scoreDifference =
      right.analysis.score.total - left.analysis.score.total;
    if (scoreDifference !== 0) return scoreDifference;

    return (
      remainingRackValue(player, left) -
      remainingRackValue(player, right)
    );
  });

  let chosen = sorted[0];

  if (level === "easy") {
    const pool = sorted.slice(Math.floor(sorted.length / 2));
    const roll = nextRandom(
      (state.seed ^ state.turnNumber ^ 0x9e3779b9) >>> 0,
    ).value;
    chosen = pool[Math.floor(roll * pool.length)] ?? sorted[0];
  }

  return {
    action: {
      type: "play",
      playerId: player.id,
      turnNumber: state.turnNumber,
      placements: chosen.placements,
    },
    candidates: candidates.length,
    level,
  };
};
