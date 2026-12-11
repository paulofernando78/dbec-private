import {
  cellKey,
  isBoardEmpty,
  isBoardShapeValid,
  isInsideBoard,
} from "./board.mjs";
import { CENTER_COL, CENTER_ROW } from "./constants.mjs";
import { SCRABBLE_ERROR, scrabbleFailure } from "./errors.mjs";

const ORTHOGONAL_STEPS = Object.freeze([
  [-1, 0],
  [1, 0],
  [0, -1],
  [0, 1],
]);

const isPlacement = (placement) =>
  Boolean(placement) &&
  typeof placement === "object" &&
  Number.isInteger(placement.row) &&
  Number.isInteger(placement.col) &&
  Boolean(placement.tile) &&
  typeof placement.tile === "object" &&
  typeof placement.tile.id === "string";

const fail = (code, details) => scrabbleFailure(code, details);

export const validateGeometry = ({ board, placements }) => {
  if (!isBoardShapeValid(board)) {
    return fail(SCRABBLE_ERROR.INVALID_BOARD);
  }

  if (!Array.isArray(placements) || placements.length === 0) {
    return fail(SCRABBLE_ERROR.EMPTY_DRAFT);
  }

  const coordinates = new Set();
  const tileIds = new Set();

  for (const placement of placements) {
    if (!isPlacement(placement)) {
      return fail(SCRABBLE_ERROR.INVALID_PLACEMENT);
    }

    const { row, col, tile } = placement;

    if (!isInsideBoard(row, col)) {
      return fail(SCRABBLE_ERROR.OUT_OF_BOUNDS, { row, col });
    }

    if (board[row][col]) {
      return fail(SCRABBLE_ERROR.OCCUPIED_CELL, { row, col });
    }

    const key = cellKey(row, col);
    if (coordinates.has(key)) {
      return fail(SCRABBLE_ERROR.DUPLICATE_COORDINATE, { row, col });
    }
    coordinates.add(key);

    if (tileIds.has(tile.id)) {
      return fail(SCRABBLE_ERROR.DUPLICATE_TILE, { tileId: tile.id });
    }
    tileIds.add(tile.id);
  }

  const first = placements[0];
  const allSameRow = placements.every(
    (placement) => placement.row === first.row,
  );
  const allSameCol = placements.every(
    (placement) => placement.col === first.col,
  );

  if (!allSameRow && !allSameCol) {
    return fail(SCRABBLE_ERROR.NOT_IN_LINE);
  }

  const axis =
    placements.length === 1 ? null : allSameRow ? "across" : "down";
  const sorted = [...placements].sort((left, right) =>
    axis === "down" ? left.row - right.row : left.col - right.col,
  );
  const start = sorted[0];
  const end = sorted[sorted.length - 1];

  // As peças novas podem estar separadas por peças já existentes, mas não por
  // casas vazias. Exemplo: colocar C e T ao redor de um A já na mesa forma CAT.
  if (axis !== null) {
    const rowStep = axis === "down" ? 1 : 0;
    const colStep = axis === "across" ? 1 : 0;
    const length =
      axis === "down"
        ? end.row - start.row + 1
        : end.col - start.col + 1;

    for (let offset = 0; offset < length; offset += 1) {
      const row = start.row + rowStep * offset;
      const col = start.col + colStep * offset;

      if (!board[row][col] && !coordinates.has(cellKey(row, col))) {
        return fail(SCRABBLE_ERROR.GAP_IN_WORD, { row, col });
      }
    }
  }

  if (isBoardEmpty(board)) {
    if (placements.length < 2) {
      return fail(SCRABBLE_ERROR.FIRST_MOVE_TOO_SHORT);
    }

    if (!coordinates.has(cellKey(CENTER_ROW, CENTER_COL))) {
      return fail(SCRABBLE_ERROR.FIRST_MOVE_MUST_COVER_CENTER);
    }
  } else {
    const connected = placements.some((placement) =>
      ORTHOGONAL_STEPS.some(([rowOffset, colOffset]) => {
        const row = placement.row + rowOffset;
        const col = placement.col + colOffset;
        return isInsideBoard(row, col) && Boolean(board[row][col]);
      }),
    );

    if (!connected) {
      return fail(SCRABBLE_ERROR.NOT_CONNECTED);
    }
  }

  return {
    ok: true,
    axis,
    start: { row: start.row, col: start.col },
    end: { row: end.row, col: end.col },
  };
};
