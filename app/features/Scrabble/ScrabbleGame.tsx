import { useEffect, useLayoutEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import { DndContext, DragOverlay, PointerSensor, pointerWithin, useSensor, useSensors, type DragEndEvent } from "@dnd-kit/core";
import { arrayMove } from "@dnd-kit/sortable";

import type {
  AnalyzePlayResult,
  Placement,
  Tile,
  WordIndex,
} from "../../../shared/scrabble/index.mjs";
import {
  analyzePlay,
  createPreviewState,
  extractWords,
  scoreWords,
  toPlacedTile,
} from "../../../shared/scrabble/index.mjs";
import { GlobalSearch } from "@/components/layout/GlobalSearch";
import { GameRoomLayout } from "@/components/games/GameRoomLayout";
import { type PlayersPanelPlayer } from "@/components/games/PlayersPanel";
import { RemovePlayerDialog } from "@/components/games/RemovePlayerDialog";
import { Surface } from "@/components/ui/Surface";
import { ConfirmDialog } from "@/components/ui/ConfirmDialog";
import { Modal } from "@/components/ui/Modal";

import { ScrabbleBoard } from "./ScrabbleBoard";
import { ScrabbleGameOver } from "./ScrabbleGameOver";
import { ScrabbleHud } from "./ScrabbleHud";
import { ScrabbleLastMove } from "./ScrabbleLastMove";
import { ScrabbleMoveSummary } from "./ScrabbleMoveSummary";
import { ScrabbleRack } from "./ScrabbleRack";
import { useTurnTimer } from "./useTurnTimer";
import type {
  ScrabbleRoomView,
  TileView,
} from "./types";

type ScrabbleGameProps = {
  room: ScrabbleRoomView;
  myId: string;
  roomCode: string;
  lexicon: WordIndex | null;
  lexiconError: string;
  error: string;
  isHost: boolean;
  send: (message: object) => void;
  onLeave: () => void;
};

const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

const shuffleRack = (rack: TileView[]) => {
  const result = [...rack];

  for (let index = result.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [result[index], result[swapIndex]] = [result[swapIndex], result[index]];
  }

  return result;
};

export function ScrabbleGame({
  room,
  myId,
  roomCode,
  lexicon,
  lexiconError,
  error,
  isHost,
  send,
  onLeave,
}: ScrabbleGameProps) {
  const game = room.game;
  const myRack = game?.myRack ?? [];
  const { isTimedTurn, secondsLeft, turnProgress } = useTurnTimer(room);
  // `game.myRack` chega como um array novo em cada mensagem do servidor. A
  // assinatura por IDs só reordena o rack quando as peças realmente mudam,
  // preservando o shuffle local entre broadcasts.
  const myRackKey = myRack.map((tile) => tile.id).join(",");
  const [placements, setPlacements] = useState<Placement[]>([]);
  const [selectedTileId, setSelectedTileId] = useState<string | null>(null);
  const [blankTarget, setBlankTarget] = useState<{
    tile: TileView;
    row: number;
    col: number;
  } | null>(null);
  const [exchangeMode, setExchangeMode] = useState(false);
  const [exchangeSelection, setExchangeSelection] = useState<Set<string>>(
    new Set(),
  );
  const [isPassConfirmOpen, setIsPassConfirmOpen] = useState(false);
  const [playerToRemove, setPlayerToRemove] =
    useState<PlayersPanelPlayer | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [boardZoom, setBoardZoom] = useState(100);
  const [rackHeight, setRackHeight] = useState(0);
  const boardViewportRef = useRef<HTMLDivElement>(null);
  const boardContentRef = useRef<HTMLDivElement>(null);
  const rackRef = useRef<HTMLDivElement>(null);
  const boardZoomRef = useRef(100);
  const zoomAnchorRef = useRef<{ x: number; y: number; offsetX: number; offsetY: number } | null>(null);
  const [dragTileId, setDragTileId] = useState<string | null>(null);
  const sensors = useSensors(useSensor(PointerSensor, {
    activationConstraint: { distance: 5 },
  }));
  const [rackView, setRackView] = useState<TileView[]>(myRack);

  const isMyTurn =
    Boolean(game) &&
    game?.status === "playing" &&
    game?.currentPlayerId === myId;

  useEffect(() => {
    const rack = rackRef.current;
    if (!rack) return;
    const observer = new ResizeObserver(([entry]) => {
      setRackHeight(entry.contentRect.height);
    });
    observer.observe(rack);
    setRackHeight(rack.getBoundingClientRect().height);
    return () => observer.disconnect();
  }, []);

  useLayoutEffect(() => {
    const viewport = boardViewportRef.current;
    const content = boardContentRef.current;
    const anchor = zoomAnchorRef.current;
    if (!viewport || !content || !anchor) return;
    viewport.scrollLeft = anchor.x * content.offsetWidth - anchor.offsetX;
    viewport.scrollTop = anchor.y * content.offsetHeight - anchor.offsetY;
    zoomAnchorRef.current = null;
  }, [boardZoom]);

  useEffect(() => {
    const viewport = boardViewportRef.current;
    const content = boardContentRef.current;
    if (!viewport || !content) return;

    let pinch: { distance: number; zoom: number; x: number; y: number } | null = null;
    const measure = (touches: TouchList) => {
      const first = touches[0];
      const second = touches[1];
      return {
        distance: Math.hypot(first.clientX - second.clientX, first.clientY - second.clientY),
        x: (first.clientX + second.clientX) / 2,
        y: (first.clientY + second.clientY) / 2,
      };
    };
    const start = (event: TouchEvent) => {
      if (event.touches.length < 2 || !window.matchMedia("(max-width: 805px)").matches) return;
      event.preventDefault();
      const touch = measure(event.touches);
      const rect = content.getBoundingClientRect();
      pinch = {
        distance: Math.max(1, touch.distance),
        zoom: boardZoomRef.current,
        x: (touch.x - rect.left) / rect.width,
        y: (touch.y - rect.top) / rect.height,
      };
    };
    const move = (event: TouchEvent) => {
      if (!pinch || event.touches.length < 2) return;
      event.preventDefault();
      const touch = measure(event.touches);
      const rect = viewport.getBoundingClientRect();
      const nextZoom = Math.max(100, Math.min(300, Math.round(pinch.zoom * touch.distance / pinch.distance)));
      const anchor = { x: pinch.x, y: pinch.y, offsetX: touch.x - rect.left, offsetY: touch.y - rect.top };
      if (nextZoom === boardZoomRef.current) {
        viewport.scrollLeft = anchor.x * content.offsetWidth - anchor.offsetX;
        viewport.scrollTop = anchor.y * content.offsetHeight - anchor.offsetY;
        return;
      }
      zoomAnchorRef.current = anchor;
      boardZoomRef.current = nextZoom;
      setBoardZoom(nextZoom);
    };
    const end = () => { pinch = null; };
    viewport.addEventListener("touchstart", start, { passive: false });
    viewport.addEventListener("touchmove", move, { passive: false });
    viewport.addEventListener("touchend", end);
    viewport.addEventListener("touchcancel", end);
    return () => {
      viewport.removeEventListener("touchstart", start);
      viewport.removeEventListener("touchmove", move);
      viewport.removeEventListener("touchend", end);
      viewport.removeEventListener("touchcancel", end);
    };
  }, [game?.status]);

  useEffect(() => {
    setRackView(myRack);
    // A dependência é a assinatura das peças, não o array novo do servidor.
  }, [myRackKey]);

  useEffect(() => {
    setPlacements([]);
    setSelectedTileId(null);
    setBlankTarget(null);
    setExchangeMode(false);
    setExchangeSelection(new Set());
    setIsPassConfirmOpen(false);
    setIsSubmitting(false);
  }, [game?.turnNumber, game?.currentPlayerId]);

  // Uma jogada recusada não muda o turno; liberar o envio no erro evita que os
  // botões fiquem presos depois de uma rejeição do servidor.
  useEffect(() => {
    if (error) setIsSubmitting(false);
  }, [error]);

  // Rede de segurança: se o socket cair antes de responder, o envio é liberado
  // em vez de deixar Play/Pass/Exchange desabilitados para sempre.
  useEffect(() => {
    if (!isSubmitting) return;
    const timeout = window.setTimeout(() => setIsSubmitting(false), 8_000);
    return () => window.clearTimeout(timeout);
  }, [isSubmitting]);

  const previewState = useMemo(
    () =>
      game
        ? createPreviewState({
            board: game.board,
            playerId: myId,
            rack: game.myRack,
            turnNumber: game.turnNumber,
          })
        : null,
    [game, myId],
  );

  const preview: AnalyzePlayResult | null = useMemo(() => {
    if (!game || !previewState || !lexicon || placements.length === 0) {
      return null;
    }

    return analyzePlay({
      state: previewState,
      playerId: myId,
      placements,
      lexicon,
    });
  }, [game, lexicon, myId, placements, previewState]);

  // Pontuação provisória: soma as palavras formadas mesmo antes de a jogada
  // passar na validação (palavra ainda incompleta, fora do léxico ou geometria
  // inválida), para o placar acompanhar cada peça colocada no tabuleiro.
  const draftScore = useMemo(() => {
    if (!game || placements.length === 0) return null;
    try {
      const words = extractWords({ board: game.board, placements });
      if (words.length === 0) return null;
      return scoreWords({ words, placements });
    } catch {
      return null;
    }
  }, [game, placements]);

  if (!game) return null;

  const canPlay =
    isMyTurn && Boolean(preview?.ok) && placements.length > 0;
  const previewScore = preview?.ok ? preview.score.total : null;
  const moveScore = preview?.ok ? preview.score : draftScore;
  const isDraggingBoardTile = Boolean(
    dragTileId && placements.some((placement) => placement.tile.id === dragTileId),
  );
  const canExchange =
    isMyTurn && placements.length === 0 && game.bagCount >= 7;

  const placeTile = (tile: TileView, row: number, col: number, letter: string) => {
    const placed = toPlacedTile(tile as Tile, letter);
    setPlacements((current) => [
      ...current.filter((placement) => placement.tile.id !== tile.id),
      { row, col, tile: placed },
    ]);
    setSelectedTileId(null);
  };

  const handleCellClick = (row: number, col: number) => {
    if (!isMyTurn || exchangeMode) return;
    if (game.board[row][col]) return;

    const existing = placements.find(
      (placement) => placement.row === row && placement.col === col,
    );

    if (existing) {
      setPlacements((current) =>
        current.filter((placement) => placement.tile.id !== existing.tile.id),
      );
      setSelectedTileId(null);
      return;
    }

    if (!selectedTileId) return;

    const tile = game.myRack.find(
      (candidate) => candidate.id === selectedTileId,
    );
    if (!tile) return;

    if (tile.isBlank) {
      setBlankTarget({ tile, row, col });
      return;
    }

    placeTile(tile, row, col, tile.letter ?? "");
  };

  const handleDragEnd = ({ active, over }: DragEndEvent) => {
    setDragTileId(null);
    if (!over) return;

    const tileId = active.data.current?.tileId as string | undefined;
    const fromRack = active.data.current?.fromRack === true;
    const overTileId =
      over.data.current?.fromRack === true
        ? (over.data.current?.tileId as string | undefined)
        : undefined;
    const overRack =
      over.data.current?.rackDrop === true || overTileId !== undefined;
    const draft = tileId
      ? placements.find((placement) => placement.tile.id === tileId)
      : undefined;

    // Peça que já está no tabuleiro e é solta no rack volta para o rack.
    if (tileId && draft && overRack) {
      setPlacements((current) =>
        current.filter((placement) => placement.tile.id !== tileId),
      );
      setSelectedTileId(null);
      return;
    }

    // Troca de lugar no rack: as peças já deslizaram durante o arrasto (o
    // `useSortable` aplica o transform/transition); aqui só fechamos a ordem.
    if (tileId && fromRack && overTileId && tileId !== overTileId) {
      setRackView((current) => {
        const from = current.findIndex((tile) => tile.id === tileId);
        const to = current.findIndex((tile) => tile.id === overTileId);
        return from === -1 || to === -1
          ? current
          : arrayMove(current, from, to);
      });
      return;
    }

    if (over.data.current?.fromRack === true) return;

    if (!isMyTurn || exchangeMode) return;

    const row = over.data.current?.row as number | undefined;
    const col = over.data.current?.col as number | undefined;
    if (!tileId || row === undefined || col === undefined || game.board[row]?.[col]) return;
    if (placements.some((placement) => placement.row === row && placement.col === col)) return;

    const tile = game.myRack.find((candidate) => candidate.id === tileId);
    if (!tile) return;
    if (tile.isBlank && !draft) {
      setBlankTarget({ tile, row, col });
      return;
    }
    placeTile(tile, row, col, draft?.tile.letter ?? tile.letter ?? "");
  };

  const handleSelectTile = (tileId: string) => {
    if (!isMyTurn) return;
    setSelectedTileId((current) =>
      current === tileId ? null : tileId,
    );
  };

  const handleToggleExchangeTile = (tileId: string) => {
    setExchangeSelection((current) => {
      const next = new Set(current);
      if (next.has(tileId)) next.delete(tileId);
      else next.add(tileId);
      return next;
    });
  };

  const handlePlay = () => {
    if (!canPlay || isSubmitting) return;
    setIsSubmitting(true);
    send({
      type: "play",
      turnNumber: game.turnNumber,
      placements,
    });
  };

  const handlePass = () => {
    if (!isMyTurn || placements.length > 0) return;
    setIsPassConfirmOpen(true);
  };

  const confirmPass = () => {
    if (isSubmitting) return;
    setIsSubmitting(true);
    send({ type: "pass", turnNumber: game.turnNumber });
    setIsPassConfirmOpen(false);
  };

  const handleExchange = () => {
    if (exchangeSelection.size === 0 || isSubmitting) return;
    setIsSubmitting(true);
    send({
      type: "exchange",
      turnNumber: game.turnNumber,
      tileIds: [...exchangeSelection],
    });
    setExchangeMode(false);
    setExchangeSelection(new Set());
  };

  const handleRecall = () => {
    setPlacements([]);
    setSelectedTileId(null);
  };

  const handleShuffle = () => {
    setRackView((current) => shuffleRack(current));
  };

  const lastMove = game.lastMove;
  const result = game.result;
  const draggedTile = placements.find((placement) => placement.tile.id === dragTileId)?.tile
    ?? game.myRack.find((tile) => tile.id === dragTileId);

  return (
    <>
      <DndContext
        sensors={sensors}
        collisionDetection={pointerWithin}
        onDragStart={({ active }) => setDragTileId(active.data.current?.tileId ?? null)}
        onDragEnd={handleDragEnd}
        onDragCancel={() => setDragTileId(null)}
      >
      <GameRoomLayout
        fill
        sidebarMobileGrid
        collapsibleSidebar
        playersClassName="border border-gray-300 dark:border-gray-600"
        onRemove={isHost ? (player) => setPlayerToRemove(player) : undefined}
        onLeave={onLeave}
        isHost={isHost}
        players={room.players.map((player) => ({
          id: player.id,
          name: player.name,
          isYou: player.id === myId,
          isCurrent: player.isCurrent,
          isBot: player.kind === "bot",
          connected: player.connected,
          detail: `${player.rackCount} tiles · ${player.score} points${
            player.kind === "bot"
              ? ` · ${player.botLevel ?? "medium"}`
              : !player.connected
                ? " · offline"
                : ""
          }`,
        }))}
        sidebarBefore={
          <ScrabbleHud
            room={room}
            myId={myId}
            roomCode={roomCode}
            isTimedTurn={isTimedTurn}
            secondsLeft={secondsLeft}
            turnProgress={turnProgress}
            onCopyCode={() => void navigator.clipboard.writeText(roomCode)}
          />
        }
        sidebarAfter={
          <>
            <ScrabbleMoveSummary
              isLexiconReady={Boolean(lexicon)}
              hasPlacements={placements.length > 0}
              preview={preview}
              draftScore={draftScore}
            />
            <ScrabbleLastMove lastMove={lastMove} players={room.players} />
            {result && (
              <ScrabbleGameOver
                result={result}
                players={room.players}
                isHost={isHost}
                onRestart={() => send({ type: "game:restart" })}
              />
            )}
            {!isMyTurn && game.status === "playing" && (
              <p className="rounded-xl bg-slate-100 p-3 text-center text-sm font-semibold text-slate-500">
                Waiting for{" "}
                {room.players.find(
                  (player) => player.id === game.currentPlayerId,
                )?.name ?? "the next player"}
                …
              </p>
            )}
          </>
        }
      >
        <div className="flex min-w-0 flex-1 flex-col gap-2">
          <Surface className="shrink-0 bg-(--surface) p-3! shadow-sm">
            <GlobalSearch closeNavBar={() => {}} />
          </Surface>

          {/* A stage é um container de tamanho que inclui o rack: o tabuleiro
              usa o menor lado entre a largura e a altura disponível (descontando
              a altura real do rack), e o rack fica sempre logo abaixo dele.
              No layout de coluna única (até 805px) a mesa ocupa a largura toda
              da tela: as margens negativas anulam o padding lateral da página
              (p-3 e sm:p-4 em ScrabblePage), sem encostar no cabeçalho. */}
          <div
            className="flex min-h-0 flex-1 flex-col items-center gap-2 [container-type:size] max-[805px]:-mx-3 max-[805px]:flex-none max-[805px]:h-auto max-[805px]:w-[calc(100%+1.5rem)] max-[805px]:[container-type:normal] min-[640px]:max-[805px]:-mx-4 min-[640px]:max-[805px]:w-[calc(100%+2rem)]"
            style={{ "--rack-height": `${rackHeight}px` } as CSSProperties}
          >
            <div
              ref={boardViewportRef}
              className="aspect-square overflow-hidden max-[805px]:w-full! max-[805px]:overflow-auto max-[805px]:[touch-action:pan-x_pan-y]"
              style={{
                width:
                  "min(100cqw, calc(100cqh - var(--rack-height, 0px) - 0.5rem))",
              }}
            >
              <div
                ref={boardContentRef}
                className="aspect-square w-full max-[805px]:w-(--board-zoom) max-[805px]:max-w-none"
                style={{ "--board-zoom": `${boardZoom}%` } as CSSProperties}
              >
                <ScrabbleBoard
                  board={game.board}
                  placements={placements}
                  lastMove={lastMove}
                  score={moveScore}
                  scoreValid={Boolean(preview?.ok)}
                  disabled={!isMyTurn || exchangeMode}
                  invalid={Boolean(preview && !preview.ok)}
                  onCellClick={handleCellClick}
                />
              </div>
            </div>

            <div ref={rackRef} className="w-full shrink-0">
              <ScrabbleRack
                rack={rackView}
                bagCount={room.game?.bagCount ?? 0}
                placements={placements}
                selectedTileId={selectedTileId}
                isMyTurn={isMyTurn}
                isSubmitting={isSubmitting}
                exchangeMode={exchangeMode}
                exchangeSelection={exchangeSelection}
                previewScore={previewScore}
                isDraggingBoardTile={isDraggingBoardTile}
                canPlay={canPlay}
                canExchange={canExchange}
                secondsLeft={isTimedTurn ? secondsLeft : null}
                turnProgress={turnProgress}
                onSelectTile={handleSelectTile}
                onToggleExchangeTile={handleToggleExchangeTile}
                onShuffle={handleShuffle}
                onRecall={handleRecall}
                onToggleExchange={() => {
                  setExchangeMode((current) => !current);
                  setExchangeSelection(new Set());
                  setSelectedTileId(null);
                }}
                onConfirmExchange={handleExchange}
                onPass={handlePass}
                onPlay={handlePlay}
              />
            </div>
          </div>

          {error && (
            <p className="shrink-0 rounded-lg bg-red-50 p-3 font-semibold text-red-700">
              {error}
            </p>
          )}
          {lexiconError && (
            <p className="shrink-0 rounded-lg bg-amber-50 p-3 font-semibold text-amber-800">
              {lexiconError}
            </p>
          )}
        </div>
      </GameRoomLayout>
      <DragOverlay dropAnimation={null}>
        {draggedTile && (
          <div className="grid size-11 place-items-center rounded-md border border-[#c9c0a5] bg-[#f5eedb] text-xl font-black text-[#145c3a] shadow-lg">
            {draggedTile.letter ?? "?"}
          </div>
        )}
      </DragOverlay>
      </DndContext>

      {isPassConfirmOpen && (
        <ConfirmDialog
          title="Pass your turn?"
          description="You will skip this turn without playing a word."
          confirmLabel="Pass turn"
          tone="primary"
          isPending={isSubmitting}
          onCancel={() => setIsPassConfirmOpen(false)}
          onConfirm={confirmPass}
        />
      )}

      {playerToRemove && (
        <RemovePlayerDialog
          playerName={playerToRemove.name}
          onCancel={() => setPlayerToRemove(null)}
          onConfirm={() => {
            send({ type: "player:remove", playerId: playerToRemove.id });
            setPlayerToRemove(null);
          }}
        />
      )}

      {blankTarget && (
        <Modal
          title="Choose a letter"
          subtitle="A blank tile can be any letter."
          onClose={() => setBlankTarget(null)}
        >
          <div className="grid grid-cols-6 gap-2">
            {alphabet.map((letter) => (
              <button
                key={letter}
                type="button"
                onClick={() => {
                  placeTile(
                    blankTarget.tile,
                    blankTarget.row,
                    blankTarget.col,
                    letter,
                  );
                  setBlankTarget(null);
                }}
                className="grid aspect-square place-items-center rounded-lg border border-[#c9c0a5] bg-[#f5eedb] text-lg font-black text-[#145c3a] shadow-sm hover:bg-[#faf4e4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500"
              >
                {letter}
              </button>
            ))}
          </div>
        </Modal>
      )}
    </>
  );
}
