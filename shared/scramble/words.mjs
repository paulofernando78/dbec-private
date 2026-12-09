import { cellKey, cloneBoard, isInsideBoard } from "./board.mjs";
import { SCRAMBLE_ERROR, scrambleFailure } from "./errors.mjs";

const DIRECTIONS = Object.freeze([
  Object.freeze({ direction: "across", rowStep: 0, colStep: 1 }),
  Object.freeze({ direction: "down", rowStep: 1, colStep: 0 }),
]);

export const buildProposedBoard = (board, placements) => {
  const proposed = cloneBoard(board);

  for (const placement of placements) {
    const { row, col, tile } = placement;

    if (!isInsideBoard(row, col)) {
      throw new RangeError("Scramble: posição fora do tabuleiro.");
    }
    if (proposed[row][col]) {
      throw new Error("Scramble: a casa proposta já está ocupada.");
    }
    if (!tile || typeof tile.letter !== "string") {
      throw new Error("Scramble: a peça proposta não tem letra.");
    }

    proposed[row][col] = tile;
  }

  return proposed;
};

const scanRun = (board, row, col, rowStep, colStep) => {
  let startRow = row;
  let startCol = col;

  while (
    isInsideBoard(startRow - rowStep, startCol - colStep) &&
    board[startRow - rowStep][startCol - colStep]
  ) {
    startRow -= rowStep;
    startCol -= colStep;
  }

  const cells = [];
  let currentRow = startRow;
  let currentCol = startCol;

  while (isInsideBoard(currentRow, currentCol) && board[currentRow][currentCol]) {
    cells.push({
      row: currentRow,
      col: currentCol,
      tile: board[currentRow][currentCol],
    });
    currentRow += rowStep;
    currentCol += colStep;
  }

  return cells;
};

// Varre os dois eixos a partir de cada peça nova. A palavra principal é
// encontrada várias vezes (uma por peça), mas a chave direção + início a
// registra uma única vez. O mesmo laço encontra as palavras cruzadas e cobre o
// caso de uma peça só, que pode formar uma palavra em cada eixo.
export const extractWords = ({ board, placements }) => {
  const proposed = buildProposedBoard(board, placements);
  const newKeys = new Set(
    placements.map((placement) => cellKey(placement.row, placement.col)),
  );
  const words = new Map();

  for (const placement of placements) {
    for (const { direction, rowStep, colStep } of DIRECTIONS) {
      const cells = scanRun(
        proposed,
        placement.row,
        placement.col,
        rowStep,
        colStep,
      );

      if (cells.length < 2) continue;

      const start = cells[0];
      const key = `${direction}:${start.row}:${start.col}`;
      if (words.has(key)) continue;

      const wordCells = cells.map((cell) => {
        if (typeof cell.tile?.letter !== "string") {
          throw new Error("Scramble: palavra formada por uma peça sem letra.");
        }

        return {
          ...cell,
          isNew: newKeys.has(cellKey(cell.row, cell.col)),
        };
      });
      const word = wordCells.map((cell) => cell.tile.letter).join("");

      words.set(key, {
        direction,
        row: start.row,
        col: start.col,
        word,
        cells: wordCells,
        newTileIds: wordCells
          .filter((cell) => cell.isNew)
          .map((cell) => cell.tile.id),
      });
    }
  }

  return [...words.values()].sort(
    (left, right) =>
      left.row - right.row ||
      left.col - right.col ||
      left.direction.localeCompare(right.direction),
  );
};

export const validateWords = ({ words, placements, lexicon }) => {
  if (!Array.isArray(words) || words.length === 0) {
    return scrambleFailure(SCRAMBLE_ERROR.NO_WORDS_FORMED);
  }

  const coveredTileIds = new Set(
    words.flatMap((word) => word.newTileIds ?? []),
  );
  const uncovered = placements.find(
    (placement) => !coveredTileIds.has(placement.tile.id),
  );

  if (uncovered) {
    return scrambleFailure(SCRAMBLE_ERROR.NO_WORDS_FORMED, {
      tileId: uncovered.tile.id,
    });
  }

  if (!lexicon || typeof lexicon.hasWord !== "function") {
    throw new TypeError("Scramble: informe um léxico com hasWord().");
  }

  for (const word of words) {
    if (!lexicon.hasWord(word.word)) {
      return scrambleFailure(SCRAMBLE_ERROR.WORD_NOT_IN_LEXICON, {
        word: word.word,
      });
    }
  }

  return { ok: true, words };
};
