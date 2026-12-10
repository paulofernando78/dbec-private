import { useEffect, useMemo, useState } from "react";
import { Flag, RotateCcw, Sparkles } from "lucide-react";

import type {
  AnalyzePlayResult,
  Placement,
  Tile,
  WordIndex,
} from "../../../shared/scramble/index.mjs";
import {
  analyzePlay,
  createPreviewState,
  toPlacedTile,
} from "../../../shared/scramble/index.mjs";
import { GlobalSearch } from "@/components/layout/GlobalSearch";
import { PlayersPanel, type PlayersPanelPlayer } from "@/components/games/PlayersPanel";
import { RemovePlayerDialog } from "@/components/games/RemovePlayerDialog";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Modal } from "@/components/ui/Modal";

import { ScrambleBoard } from "./ScrambleBoard";
import { ScrambleHud } from "./ScrambleHud";
import { ScrambleRack } from "./ScrambleRack";
import type {
  ScrambleRoomView,
  TileView,
} from "./types";

type ScrambleGameProps = {
  room: ScrambleRoomView;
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

export function ScrambleGame({
  room,
  myId,
  roomCode,
  lexicon,
  lexiconError,
  error,
  isHost,
  send,
  onLeave,
}: ScrambleGameProps) {
  const game = room.game;
  const myRack = game?.myRack ?? [];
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
  const [rackView, setRackView] = useState<TileView[]>(myRack);

  const isMyTurn =
    Boolean(game) &&
    game?.status === "playing" &&
    game?.currentPlayerId === myId;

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

  if (!game) return null;

  const canPlay =
    isMyTurn && Boolean(preview?.ok) && placements.length > 0;
  const previewScore = preview?.ok ? preview.score.total : null;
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
  const winners =
    result?.winnerIds
      .map((id) => room.players.find((player) => player.id === id)?.name)
      .filter(Boolean)
      .join(", ") ?? "";

  return (
    <div className="mx-auto grid w-full max-w-7xl gap-4 xl:grid-cols-[minmax(0,20rem)_minmax(0,1fr)] xl:items-start">
      <div className="contents xl:block xl:min-w-0 xl:space-y-4">
        <div className="order-1 min-w-0 xl:order-none">
          <ScrambleHud
            room={room}
            myId={myId}
            roomCode={roomCode}
            onCopyCode={() => void navigator.clipboard.writeText(roomCode)}
            onLeave={onLeave}
          />
        </div>

        <PlayersPanel
          className="order-1 min-w-0 xl:order-none"
          countLabel={`${room.players.length} players`}
          onRemove={
            isHost ? (player) => setPlayerToRemove(player) : undefined
          }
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
        />

        <aside className="order-3 min-w-0 space-y-4 xl:order-none">
          <Card
            title="Your move"
            className="bg-(--surface) shadow-sm"
          >
          {!lexicon ? (
            <p className="text-sm text-slate-500">
              Loading the course dictionary…
            </p>
          ) : placements.length === 0 ? (
            <div className="space-y-2 text-sm text-slate-500">
              <p>Select a tile, then tap a square.</p>
              <p>
                The first word must cover the center and use at least two
                tiles.
              </p>
            </div>
          ) : preview?.ok ? (
            <div>
              <div className="flex items-center justify-between gap-2">
                <p className="text-3xl font-black tabular-nums">
                  {preview.score.total}
                </p>
                {preview.score.bingo > 0 && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2 py-1 text-xs font-black text-amber-800">
                    <Sparkles className="size-3" /> Bingo +{preview.score.bingo}
                  </span>
                )}
              </div>
              <ul className="mt-3 space-y-1 text-sm">
                {preview.score.words.map((word) => (
                  <li
                    key={`${word.direction}-${word.row}-${word.col}`}
                    className="flex items-baseline justify-between gap-2"
                  >
                    <span className="font-black tracking-wide">
                      {word.word}
                    </span>
                    <span className="font-semibold text-slate-500">
                      +{word.points}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            <div className="space-y-2">
              <p className="font-semibold text-red-700">
                {preview?.message ?? "This move is not valid."}
              </p>
              {preview &&
                !preview.ok &&
                typeof preview.details?.word === "string" && (
                  <p className="text-sm text-slate-500">
                    Word: {preview.details.word}
                  </p>
                )}
            </div>
          )}
        </Card>

        <Card title="Last move" className="bg-(--surface) shadow-sm">
          {!lastMove ? (
            <p className="text-sm text-slate-500">No moves yet.</p>
          ) : lastMove.type === "play" ? (
            <div>
              <p className="text-sm font-semibold text-slate-500">
                {room.players.find((player) => player.id === lastMove.playerId)
                  ?.name ?? "Player"}{" "}
                scored {lastMove.score}
              </p>
              <ul className="mt-2 space-y-1 text-sm">
                {lastMove.words.map((word) => (
                  <li
                    key={`${word.direction}-${word.row}-${word.col}`}
                    className="flex items-baseline justify-between gap-2"
                  >
                    <span className="font-black tracking-wide">
                      {word.word}
                    </span>
                    <span className="font-semibold text-slate-500">
                      +{word.points}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ) : lastMove.type === "exchange" ? (
            <p className="text-sm text-slate-500">
              Exchanged {lastMove.returnedCount} tile
              {lastMove.returnedCount === 1 ? "" : "s"}.
            </p>
          ) : (
            <p className="text-sm text-slate-500">Passed the turn.</p>
          )}
        </Card>

        {result && (
          <Card title="Game over" className="bg-amber-50 shadow-sm">
            <p className="text-lg font-black">
              {winners ? `${winners} won!` : "Game finished"}
            </p>
            <ul className="mt-2 space-y-1 text-sm">
              {room.players.map((player) => (
                <li
                  key={player.id}
                  className="flex items-baseline justify-between gap-2"
                >
                  <span className="font-semibold">{player.name}</span>
                  <span className="font-black tabular-nums">
                    {result.scores[player.id] ?? player.score}
                  </span>
                </li>
              ))}
            </ul>
            {isHost && (
              <Button
                className="mt-4 w-full!"
                fullWidth
                icon={<RotateCcw />}
                onClick={() => send({ type: "game:restart" })}
              >
                Play again
              </Button>
            )}
          </Card>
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
        </aside>
      </div>

      <div className="order-2 min-w-0 space-y-4 xl:order-none">
        <Card className="bg-(--surface) shadow-sm">
          <GlobalSearch closeNavBar={() => {}} />
        </Card>

        <Card className="bg-(--surface) shadow-sm">
          <ScrambleBoard
            board={game.board}
            placements={placements}
            lastMove={lastMove}
            disabled={!isMyTurn || exchangeMode}
            invalid={Boolean(preview && !preview.ok)}
            onCellClick={handleCellClick}
          />

          <div className="mt-3">
            <ScrambleRack
              rack={rackView}
              placements={placements}
              selectedTileId={selectedTileId}
              isMyTurn={isMyTurn}
              isSubmitting={isSubmitting}
              exchangeMode={exchangeMode}
              exchangeSelection={exchangeSelection}
              previewScore={previewScore}
              canPlay={canPlay}
              canExchange={canExchange}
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

          {error && (
            <p className="mt-3 rounded-lg bg-red-50 p-3 font-semibold text-red-700">
              {error}
            </p>
          )}
          {lexiconError && (
            <p className="mt-3 rounded-lg bg-amber-50 p-3 font-semibold text-amber-800">
              {lexiconError}
            </p>
          )}
        </Card>
      </div>

      {isPassConfirmOpen && (
        <Modal
          title="Pass your turn?"
          subtitle="You will skip this turn without playing a word."
          onClose={() => setIsPassConfirmOpen(false)}
          className="max-w-sm"
        >
          <div className="grid grid-cols-2 gap-3">
            <Button fullWidth onClick={() => setIsPassConfirmOpen(false)}>
              Cancel
            </Button>
            <Button fullWidth icon={<Flag />} onClick={confirmPass}>
              Pass turn
            </Button>
          </div>
        </Modal>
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
                className="grid aspect-square place-items-center rounded-lg border border-amber-500 bg-amber-200 text-lg font-black text-slate-900 shadow-sm hover:bg-amber-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500"
              >
                {letter}
              </button>
            ))}
          </div>
        </Modal>
      )}
    </div>
  );
}
