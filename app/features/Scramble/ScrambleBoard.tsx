import type { Placement } from "../../../shared/scramble/index.mjs";
import {
  BONUS,
  BONUS_LAYOUT,
  CENTER,
  cellKey,
} from "../../../shared/scramble/index.mjs";

import type { BoardView, ScrambleMove } from "./types";

type ScrambleBoardProps = {
  board: BoardView;
  placements: Placement[];
  lastMove: ScrambleMove | null;
  disabled?: boolean;
  invalid?: boolean;
  onCellClick: (row: number, col: number) => void;
};

const bonusLabels: Record<string, string> = {
  [BONUS.DOUBLE_LETTER]: "DL",
  [BONUS.TRIPLE_LETTER]: "TL",
  [BONUS.DOUBLE_WORD]: "DW",
  [BONUS.TRIPLE_WORD]: "TW",
};

const bonusNames: Record<string, string> = {
  [BONUS.DOUBLE_LETTER]: "double letter",
  [BONUS.TRIPLE_LETTER]: "triple letter",
  [BONUS.DOUBLE_WORD]: "double word",
  [BONUS.TRIPLE_WORD]: "triple word",
};

const bonusClasses: Record<string, string> = {
  [BONUS.DOUBLE_LETTER]: "bg-sky-300 text-slate-900",
  [BONUS.TRIPLE_LETTER]: "bg-blue-600 text-white",
  [BONUS.DOUBLE_WORD]: "bg-rose-400 text-white",
  [BONUS.TRIPLE_WORD]: "bg-red-700 text-white",
};

export function ScrambleBoard({
  board,
  placements,
  lastMove,
  disabled = false,
  invalid = false,
  onCellClick,
}: ScrambleBoardProps) {
  const draftByCell = new Map(
    placements.map((placement) => [
      cellKey(placement.row, placement.col),
      placement,
    ]),
  );
  const lastMoveCells = new Set(
    lastMove?.type === "play"
      ? lastMove.placements.map((placement) =>
          cellKey(placement.row, placement.col),
        )
      : [],
  );

  return (
    <div
      className="rounded-2xl bg-amber-900 p-2 shadow-[inset_0_0_18px_rgba(0,0,0,0.35)] sm:p-3"
      aria-label="Scramble board"
    >
      <div
        className="grid gap-0.5 sm:gap-1"
        style={{ gridTemplateColumns: "repeat(15, minmax(0, 1fr))" }}
      >
        {board.map((row, rowIndex) =>
          row.map((committedTile, colIndex) => {
            const key = cellKey(rowIndex, colIndex);
            const draft = draftByCell.get(key);
            const tile = draft?.tile ?? committedTile;
            const bonus = BONUS_LAYOUT[rowIndex][colIndex];
            const center =
              rowIndex === CENTER.row && colIndex === CENTER.col;
            const isLastMove = lastMoveCells.has(key);
            const premiumLabel = bonus ? bonusLabels[bonus] : null;
            const isDraft = Boolean(draft);

            const label = tile
              ? `${tile.letter}${tile.isBlank ? ", blank" : ""}`
              : bonus
                ? bonusNames[bonus]
                : center
                  ? "center, double word"
                  : "empty";

            return (
              <button
                key={key}
                type="button"
                disabled={disabled}
                onClick={() => onCellClick(rowIndex, colIndex)}
                aria-label={`Row ${rowIndex + 1}, column ${colIndex + 1}, ${label}`}
                className={[
                  "relative grid aspect-square min-w-0 place-items-center overflow-hidden rounded-[3px] text-[clamp(0.4rem,1.1vw,0.7rem)] font-black leading-none transition-transform",
                  tile
                    ? "bg-amber-200 text-slate-900 shadow-sm"
                    : bonus
                      ? bonusClasses[bonus]
                      : "bg-amber-50 text-amber-700/70",
                  tile
                    ? isDraft
                      ? "z-10 scale-[1.04] bg-amber-100 ring-2 ring-emerald-500"
                      : "border border-amber-500/70"
                    : "",
                  isLastMove ? "ring-2 ring-yellow-400 ring-offset-0" : "",
                  invalid && isDraft ? "ring-red-500" : "",
                  disabled
                    ? "cursor-default"
                    : "cursor-pointer hover:brightness-105 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-blue-500",
                ].join(" ")}
              >
                {tile ? (
                  <>
                    <span className="translate-y-[-2%] text-[clamp(0.6rem,1.8vw,1.15rem)]">
                      {tile.letter}
                    </span>
                    {tile.value > 0 && (
                      <span className="absolute bottom-0 right-0.5 text-[clamp(0.35rem,0.9vw,0.55rem)] font-bold text-slate-700/80">
                        {tile.value}
                      </span>
                    )}
                  </>
                ) : center ? (
                  <span className="text-[clamp(0.55rem,1.6vw,1rem)] text-white">
                    ★
                  </span>
                ) : (
                  premiumLabel
                )}
              </button>
            );
          }),
        )}
      </div>
    </div>
  );
}
