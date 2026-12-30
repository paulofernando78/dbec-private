import type { ReactNode } from "react";
import { useMemo } from "react";
import { useDroppable } from "@dnd-kit/core";
import {
  SortableContext,
  rectSortingStrategy,
  useSortable,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { Flag, Play, Shuffle, X } from "lucide-react";

import type { Placement } from "../../../shared/scrabble/index.mjs";
import { ArrowsDownToLine } from "@/components/icons/ArrowsDownToLine";
import { PaperBag } from "@/components/icons/PaperBag";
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
  // `useSortable` dá o transform/transition que faz as outras peças deslizarem
  // para o novo lugar enquanto a peça arrastada passa por cima delas.
  const {
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: tileId,
    data: { tileId, fromRack: true },
    disabled,
  });

  return (
    <div
      ref={setNodeRef}
      {...listeners}
      style={{ transform: CSS.Transform.toString(transform), transition }}
      className={`w-12 shrink-0 max-[805px]:w-auto max-[805px]:min-w-0 max-[805px]:max-w-14 max-[805px]:flex-1 ${
        isDragging ? "opacity-0" : ""
      } ${disabled ? "" : "touch-none cursor-grab active:cursor-grabbing"}`}
    >
      {children}
    </div>
  );
}

function BagIcon({ count }: { count: number }) {
  return (
    <span className="relative inline-grid place-items-center">
      <PaperBag />
      <span
        aria-hidden="true"
        className="absolute translate-y-0.5 text-[0.55rem] font-black leading-none text-(--button-icon)"
      >
        {count}
      </span>
    </span>
  );
}

type ScrabbleRackProps = {
  rack: TileView[];
  bagCount: number;
  placements: Placement[];
  selectedTileId: string | null;
  isMyTurn: boolean;
  isSubmitting: boolean;
  exchangeMode: boolean;
  exchangeSelection: Set<string>;
  previewScore: number | null;
  isDraggingBoardTile: boolean;
  canPlay: boolean;
  canExchange: boolean;
  /** Segundos restantes do turno; `null` quando o turno não tem tempo. */
  secondsLeft: number | null;
  /** 0–100 restante, na mesma escala da barra do HUD. */
  turnProgress: number;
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
 * Rack + ações do turno. Fica sempre no rodapé da mesa, com o mesmo container
 * visual do tabuleiro: ações secundárias à esquerda, peças no centro e, à
 * direita, a ação principal (Play) e o contador do turno (mobile).
 */
export function ScrabbleRack({
  rack,
  bagCount,
  placements,
  selectedTileId,
  isMyTurn,
  isSubmitting,
  exchangeMode,
  exchangeSelection,
  previewScore,
  isDraggingBoardTile,
  canPlay,
  canExchange,
  secondsLeft,
  turnProgress,
  onSelectTile,
  onToggleExchangeTile,
  onShuffle,
  onRecall,
  onToggleExchange,
  onConfirmExchange,
  onPass,
  onPlay,
}: ScrabbleRackProps) {
  // A lista de peças disponíveis precisa manter a mesma identidade entre
  // renders: o dnd-kit desativa a animação de deslize quando o array de `items`
  // do `SortableContext` muda de referência a cada render.
  const available = useMemo(
    () =>
      rack.filter(
        (tile) =>
          !placements.some((placement) => placement.tile.id === tile.id),
      ),
    [rack, placements],
  );
  const sortableIds = useMemo(
    () => available.map((tile) => tile.id),
    [available],
  );
  const placedIds = new Set(placements.map((placement) => placement.tile.id));
  const slots = Array.from({ length: 7 }, (_, index) => {
    const tile = rack[index];
    // Peça colocada no tabuleiro deixa a casa vazia no mesmo lugar do rack:
    // as outras peças não deslizam para a esquerda.
    return tile && !placedIds.has(tile.id) ? tile : null;
  });
  const disabled = !isMyTurn;
  // Mesmo tamanho das peças do rack: 48px no desktop e 40px no mobile.
  const actionClassName = "max-sm:size-10";
  // Mesmas cores da barra do HUD (verde → âmbar → vermelho) aplicadas ao
  // contador numérico que aparece no rack no mobile.
  const timerTone =
    turnProgress > 50
      ? "text-green-600"
      : turnProgress > 20
        ? "text-amber-500"
        : "text-red-600";
  const { setNodeRef: setRackDropRef, isOver: isRackOver } = useDroppable({
    id: "rack",
    data: { rackDrop: true },
    disabled: !isDraggingBoardTile,
  });

  return (
    <div className="@container">
      <div className="mx-auto flex w-fit flex-nowrap gap-3 rounded-2xl bg-[#e2e7f0] p-2 shadow-[inset_0_0_18px_rgba(0,0,0,0.08)] @max-[739px]:flex-wrap @max-[739px]:justify-between @max-[739px]:gap-2 @max-[739px]:p-1.5 max-[805px]:w-full">
        <div className="order-1 flex flex-wrap items-center justify-start gap-2 @max-[739px]:justify-center">
          <Button
            size="lg"
            className={actionClassName}
            ariaLabel="Pass turn"
            icon={<Flag />}
            disabled={disabled || placements.length > 0 || isSubmitting}
            onClick={onPass}
          />
          <Button
            size="lg"
            className={actionClassName}
            ariaLabel="Shuffle rack"
            icon={<Shuffle />}
            disabled={disabled || exchangeMode}
            onClick={onShuffle}
          />
          <Button
            size="lg"
            className={actionClassName}
            ariaLabel="Exchange tiles"
            icon={<BagIcon count={bagCount} />}
            iconSize="lg"
            disabled={disabled || !canExchange || isSubmitting}
            onClick={onToggleExchange}
          />
          <Button
            size="lg"
            className={actionClassName}
            ariaLabel="Recall all tiles"
            icon={<ArrowsDownToLine />}
            disabled={disabled || placements.length === 0 || exchangeMode}
            onClick={onRecall}
          />
          {exchangeMode && (
            <Button
              size="lg"
              className={actionClassName}
              ariaLabel="Cancel exchange"
              icon={<X />}
              variant="reset"
              onClick={onToggleExchange}
            />
          )}
        </div>

        <div
          ref={setRackDropRef}
          className={`order-3 flex min-w-0 flex-1 items-end justify-center gap-2 rounded-xl transition-shadow @max-[739px]:basis-full @max-[739px]:gap-1.5 ${
            isDraggingBoardTile && isRackOver
              ? "ring-2 ring-emerald-400 ring-offset-2 ring-offset-[#e2e7f0]"
              : ""
          }`}
        >
          <SortableContext
            items={sortableIds}
            strategy={rectSortingStrategy}
          >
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
                      "relative grid @container aspect-square w-full min-w-0 place-items-center rounded-md border border-[#c9c0a5] bg-[#f5eedb] font-black text-[#145c3a] shadow-md transition-transform",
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
                  className="aspect-square w-12 shrink-0 rounded-md border border-dashed border-[#b7c0cf] max-[805px]:w-auto max-[805px]:min-w-0 max-[805px]:max-w-14 max-[805px]:flex-1"
                />
              ),
            )}
          </SortableContext>
        </div>
        <div className="order-2 ml-auto flex items-center justify-center gap-2">
          {exchangeMode ? (
            <Button
              size="lg"
              className={actionClassName}
              ariaLabel={`Exchange ${exchangeSelection.size} tiles`}
              icon={<BagIcon count={bagCount} />}
              iconSize="lg"
              disabled={exchangeSelection.size === 0 || isSubmitting}
              onClick={onConfirmExchange}
            />
          ) : (
            <>
              <Button
                size="lg"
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
            </>
          )}
          {secondsLeft !== null && (
            <span
              className={`hidden h-10 w-11 place-items-center rounded-[12px] border border-gray-300 bg-(--white) text-lg font-black tabular-nums max-[804px]:grid sm:h-12 sm:w-12 sm:text-xl dark:border-gray-600 ${timerTone}`}
              role="timer"
              aria-label={`${secondsLeft} seconds left in this turn`}
            >
              {secondsLeft}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
