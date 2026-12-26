import type { ReactNode } from "react";
import { useDraggable, useDroppable } from "@dnd-kit/core";
import type { Placement } from "../../../shared/scrabble/index.mjs";
import {
  BONUS,
  BONUS_LAYOUT,
  CENTER,
  cellKey,
} from "../../../shared/scrabble/index.mjs";

import type { BoardView, ScrabbleMove } from "./types";

type ScrabbleBoardProps = {
  board: BoardView;
  placements: Placement[];
  lastMove: ScrabbleMove | null;
  disabled?: boolean;
  invalid?: boolean;
  onCellClick: (row: number, col: number) => void;
};

function BoardCell({
  row, col, draftTileId, disabled, canDrop, label, className, onClick, children,
}: {
  row: number;
  col: number;
  draftTileId?: string;
  disabled: boolean;
  canDrop: boolean;
  label: string;
  className: string;
  onClick: () => void;
  children: ReactNode;
}) {
  const { setNodeRef: setDropRef, isOver } = useDroppable({
    id: `cell:${row}:${col}`,
    data: { row, col },
    disabled: disabled || !canDrop,
  });
  const { setNodeRef: setDragRef, listeners, attributes } = useDraggable({
    id: `tile:${draftTileId ?? `empty-${row}-${col}`}`,
    data: { tileId: draftTileId },
    disabled: disabled || !draftTileId,
  });

  return (
    <div ref={setDropRef} className={`relative min-w-0 ${isOver ? "z-20 rounded-[3px] ring-2 ring-emerald-400" : ""}`}>
      <button
        ref={setDragRef}
        type="button"
        disabled={disabled}
        {...(draftTileId && !disabled ? attributes : {})}
        {...(draftTileId && !disabled ? listeners : {})}
        onClick={onClick}
        aria-label={label}
        className={`${className} w-full ${draftTileId && !disabled ? "touch-none cursor-grab active:cursor-grabbing" : ""}`}
      >
        {children}
      </button>
    </div>
  );
}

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
  [BONUS.DOUBLE_LETTER]: "bg-[#9ed7f0] text-[#17617f]",
  [BONUS.TRIPLE_LETTER]: "bg-[#149bd7] text-white",
  [BONUS.DOUBLE_WORD]: "bg-[#f47b6b] text-white",
  [BONUS.TRIPLE_WORD]: "bg-[#e91e63] text-white",
};

/**
 * Tabuleiro 15×15. Ele preenche o quadrado que recebe (ver ScrabbleGame), e os
 * textos usam `cqw` para acompanhar o tamanho real das casas — inclusive
 * quando o tabuleiro encolhe para caber na altura da janela.
 */
export function ScrabbleBoard({
  board,
  placements,
  lastMove,
  disabled = false,
  invalid = false,
  onCellClick,
}: ScrabbleBoardProps) {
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
      className="@container size-full rounded-2xl bg-[#e2e7f0] p-1.5 shadow-[inset_0_0_18px_rgba(0,0,0,0.08)] sm:p-2"
      aria-label="Scrabble board"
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
              <BoardCell
                key={key}
                row={rowIndex}
                col={colIndex}
                draftTileId={draft?.tile.id}
                disabled={disabled}
                canDrop={!committedTile && !draft}
                onClick={() => onCellClick(rowIndex, colIndex)}
                label={`Row ${rowIndex + 1}, column ${colIndex + 1}, ${label}`}
                className={[
                  "relative grid aspect-square min-w-0 place-items-center overflow-hidden rounded-[3px] text-[clamp(0.35rem,2.1cqw,0.72rem)] font-black leading-none transition-transform",
                  bonus === BONUS.TRIPLE_WORD && rowIndex === 0 && colIndex === 0 ? "rounded-tl-lg" : "",
                  bonus === BONUS.TRIPLE_WORD && rowIndex === 0 && colIndex === row.length - 1 ? "rounded-tr-lg" : "",
                  bonus === BONUS.TRIPLE_WORD && rowIndex === board.length - 1 && colIndex === 0 ? "rounded-bl-lg" : "",
                  bonus === BONUS.TRIPLE_WORD && rowIndex === board.length - 1 && colIndex === row.length - 1 ? "rounded-br-lg" : "",
                  tile
                    ? "bg-[#f5eedb] text-[#145c3a] shadow-sm"
                    : bonus
                      ? bonusClasses[bonus]
                      : "bg-[#f0f3f8] text-slate-400",
                  tile
                    ? isDraft
                      ? "z-10 scale-[1.04] bg-[#faf4e4] ring-2 ring-emerald-500"
                      : "border border-[#c9c0a5]"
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
                    <span className="translate-y-[-2%] text-[clamp(0.55rem,3.6cqw,1.35rem)]">
                      {tile.letter}
                    </span>
                    {tile.value > 0 && (
                      <span className="absolute bottom-0 right-0.5 text-[clamp(0.3rem,1.5cqw,0.55rem)] font-bold text-[#3c5a48]">
                        {tile.value}
                      </span>
                    )}
                  </>
                ) : center ? (
                  <span className="text-[clamp(0.5rem,3cqw,1rem)] text-[#e91e63]">
                    ★
                  </span>
                ) : (
                  premiumLabel
                )}
              </BoardCell>
            );
          }),
        )}
      </div>
    </div>
  );
}
