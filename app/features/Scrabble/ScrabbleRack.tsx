import type { ReactNode } from "react";
import { useDraggable } from "@dnd-kit/core";
import { Flag, Play, Repeat2, Shuffle, X } from "lucide-react";

import type { Placement } from "../../../shared/scrabble/index.mjs";
import { ArrowsDownToLine } from "@/components/icons/ArrowsDownToLine";
import { Button } from "@/components/ui/Button";

import type { TileView } from "./types";

function DraggableRackTile({
  tileId,
  disabled,
  children,
}: {
  tileId: string;
  disabled: boolean;
  children: ReactNode;
}) {
  const { setNodeRef, listeners } = useDraggable({
    id: `tile:${tileId}`,
    data: { tileId },
    disabled,
  });

  return (
    <div
      ref={setNodeRef}
      {...listeners}
      className={`min-w-0 flex-1 basis-0 max-w-10 sm:max-w-12 ${disabled ? "" : "touch-none cursor-grab active:cursor-grabbing"}`}
    >
      {children}
    </div>
  );
}

type ScrabbleRackProps = {
  rack: TileView[];
  placements: Placement[];
  selectedTileId: string | null;
  isMyTurn: boolean;
  isSubmitting: boolean;
  exchangeMode: boolean;
  exchangeSelection: Set<string>;
  previewScore: number | null;
  canPlay: boolean;
  canExchange: boolean;
  onSelectTile: (tileId: string) => void;
  onToggleExchangeTile: (tileId: string) => void;
  onShuffle: () => void;
  onRecall: () => void;
  onToggleExchange: () => void;
  onConfirmExchange: () => void;
  onPass: () => void;
  onPlay: () => void;
};

/**
 * Rack + ações do turno. Fica sempre no rodapé da mesa, com a mesma largura e
 * o mesmo container visual do tabuleiro: ações secundárias à esquerda, peças
 * no centro e a ação principal (Play) à direita.
 */
export function ScrabbleRack({
  rack,
  placements,
  selectedTileId,
  isMyTurn,
  isSubmitting,
  exchangeMode,
  exchangeSelection,
  previewScore,
  canPlay,
  canExchange,
  onSelectTile,
  onToggleExchangeTile,
  onShuffle,
  onRecall,
  onToggleExchange,
  onConfirmExchange,
  onPass,
  onPlay,
}: ScrabbleRackProps) {
  const placedIds = new Set(placements.map((placement) => placement.tile.id));
  const available = rack.filter((tile) => !placedIds.has(tile.id));
  const slots = Array.from(
    { length: 7 },
    (_, index) => available[index] ?? null,
  );
  const disabled = !isMyTurn;
  // Mesmo tamanho das peças do rack: 40px no mobile e 48px a partir de `sm`.
  const actionClassName = "sm:size-12";

  return (
    <div className="flex flex-col gap-2 rounded-2xl bg-[#e2e7f0] p-1.5 shadow-[inset_0_0_18px_rgba(0,0,0,0.08)] sm:flex-row sm:items-center sm:gap-3 sm:p-2">
      <div className="order-2 flex flex-wrap items-center justify-center gap-2 sm:order-1 sm:justify-start">
        <Button
          className={actionClassName}
          ariaLabel="Pass turn"
          icon={<Flag />}
          disabled={disabled || placements.length > 0 || isSubmitting}
          onClick={onPass}
        />
        <Button
          className={actionClassName}
          ariaLabel="Exchange tiles"
          icon={<Repeat2 />}
          disabled={disabled || !canExchange || isSubmitting}
          onClick={onToggleExchange}
        />
        <Button
          className={actionClassName}
          ariaLabel="Shuffle rack"
          icon={<Shuffle />}
          disabled={disabled || exchangeMode}
          onClick={onShuffle}
        />
        {exchangeMode ? (
          <Button
            className={actionClassName}
            ariaLabel="Cancel exchange"
            icon={<X />}
            variant="reset"
            onClick={onToggleExchange}
          />
        ) : (
          <>
            <Button
              className={actionClassName}
              ariaLabel="Recall all tiles"
              icon={<ArrowsDownToLine />}
              disabled={disabled || placements.length === 0 || exchangeMode}
              onClick={onRecall}
            />
          </>
        )}
      </div>

      <div className="order-1 flex items-end justify-center gap-1.5 sm:order-2 sm:min-w-0 sm:flex-1 sm:gap-2">
        {slots.map((tile, index) =>
          tile ? (
            <DraggableRackTile
              key={tile.id}
              tileId={tile.id}
              disabled={disabled || exchangeMode}
            >
              <button
                type="button"
                disabled={disabled}
                onClick={() =>
                  exchangeMode
                    ? onToggleExchangeTile(tile.id)
                    : onSelectTile(tile.id)
                }
                aria-pressed={
                  exchangeMode
                    ? exchangeSelection.has(tile.id)
                    : selectedTileId === tile.id
                }
                aria-label={`Tile ${tile.isBlank ? "blank" : tile.letter}, value ${tile.value}`}
                className={[
                  "relative grid @container aspect-square w-full min-w-0 place-items-center rounded-md border border-[#c9c0a5] bg-[#f5eedb] font-black text-[#145c3a] shadow-md transition-transform max-w-10 sm:max-w-12",
                  selectedTileId === tile.id
                    ? "-translate-y-1 ring-2 ring-emerald-500"
                    : "",
                  exchangeMode && exchangeSelection.has(tile.id)
                    ? "-translate-y-1 ring-2 ring-rose-500"
                    : "",
                  disabled
                    ? "cursor-default opacity-70"
                    : "cursor-pointer hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500",
                ].join(" ")}
              >
                <span className="text-[clamp(0.8rem,52cqw,1.5rem)] leading-none">
                  {tile.isBlank ? "?" : tile.letter}
                </span>
                <span className="absolute bottom-0.5 right-1 text-[clamp(0.4rem,24cqw,0.6rem)] font-bold text-[#3c5a48]">
                  {tile.value}
                </span>
                {exchangeMode && exchangeSelection.has(tile.id) && (
                  <span className="absolute -right-1 -top-1 grid size-4 place-items-center rounded-full bg-rose-600 text-[0.55rem] text-white">
                    ×
                  </span>
                )}
              </button>
            </DraggableRackTile>
          ) : (
            <span
              key={`empty-${index}`}
              aria-hidden="true"
              className="aspect-square w-auto min-w-0 flex-1 basis-0 rounded-md border border-dashed border-[#b7c0cf] max-w-10 sm:max-w-12"
            />
          ),
        )}
      </div>

      <div className="order-3 flex items-center justify-center gap-2">
        {exchangeMode ? (
          <Button
            className={actionClassName}
            ariaLabel={`Exchange ${exchangeSelection.size} tiles`}
            icon={<Repeat2 />}
            disabled={exchangeSelection.size === 0 || isSubmitting}
            onClick={onConfirmExchange}
          />
        ) : (
          <Button
            className={actionClassName}
            ariaLabel={
              previewScore === null
                ? "Play word"
                : `Play word for ${previewScore} points`
            }
            icon={<Play />}
            disabled={disabled || !canPlay || isSubmitting}
            onClick={onPlay}
          />
        )}
      </div>
    </div>
  );
}
