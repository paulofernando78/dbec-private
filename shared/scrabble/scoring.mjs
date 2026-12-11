import { getBonus } from "./board.mjs";
import { BINGO_BONUS, RACK_SIZE } from "./constants.mjs";

const letterMultiplierFor = (bonus) =>
  bonus === "DL" ? 2 : bonus === "TL" ? 3 : 1;

const wordMultiplierFor = (bonus) =>
  bonus === "DW" ? 2 : bonus === "TW" ? 3 : 1;

// Cada palavra é pontuada separadamente. Uma peça nova que participa de duas
// palavras entra nas duas contas (é assim no Scrabble); o que não pode é a
// mesma palavra ser somada duas vezes. A extração já deduplica as palavras.
export const scoreWords = ({ words, placements }) => {
  const scoredWords = words.map((word) => {
    let letterPoints = 0;
    let wordMultiplier = 1;

    const cells = word.cells.map((cell) => {
      const bonus = getBonus(cell.row, cell.col);
      const appliedBonus = cell.isNew ? bonus : null;
      const letterMultiplier = letterMultiplierFor(appliedBonus);
      const points = cell.tile.value * letterMultiplier;

      letterPoints += points;
      if (cell.isNew) wordMultiplier *= wordMultiplierFor(bonus);

      return {
        ...cell,
        value: cell.tile.value,
        bonus,
        applied: Boolean(cell.isNew && bonus),
        letterMultiplier,
        points,
      };
    });

    return {
      ...word,
      cells,
      letterPoints,
      wordMultiplier,
      points: letterPoints * wordMultiplier,
    };
  });

  const bingo = placements.length === RACK_SIZE ? BINGO_BONUS : 0;
  const total =
    scoredWords.reduce((sum, word) => sum + word.points, 0) + bingo;

  return { total, bingo, words: scoredWords };
};
