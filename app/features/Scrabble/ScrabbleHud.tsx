import { useEffect, useRef, useState } from "react";

import { GameRoomHeader } from "@/components/games/GameRoomHeader";
import { PaperBag } from "@/components/icons/PaperBag";

import type { ScrabbleRoomView } from "./types";

type ScrabbleHudProps = {
  room: ScrabbleRoomView;
  myId: string;
  roomCode: string;
  onCopyCode: () => void;
};

export function ScrabbleHud({
  room,
  myId,
  roomCode,
  onCopyCode,
}: ScrabbleHudProps) {
  const currentPlayer = room.players.find((player) => player.isCurrent);

  // O relógio do countdown usa o horário do servidor (como no Draw & Guess):
  // assim a barra fica igual em todos os navegadores, mesmo com relógios
  // locais adiantados ou atrasados.
  const [clock, setClock] = useState(() => Date.now());
  const serverOffsetRef = useRef(0);
  const turnEndsAt = room.game?.turnEndsAt ?? null;
  const isTimedTurn = turnEndsAt !== null && room.game?.status === "playing";

  useEffect(() => {
    if (typeof room.now === "number") {
      serverOffsetRef.current = room.now - Date.now();
    }
  }, [room.now]);

  useEffect(() => {
    if (!isTimedTurn) return;
    setClock(Date.now());
    const interval = window.setInterval(() => setClock(Date.now()), 250);
    return () => window.clearInterval(interval);
  }, [isTimedTurn]);

  const remainingMs =
    turnEndsAt !== null
      ? Math.max(0, turnEndsAt - (clock + serverOffsetRef.current))
      : 0;
  const secondsLeft = Math.ceil(remainingMs / 1000);
  const turnProgress = room.turnSeconds
    ? Math.max(
        0,
        Math.min(100, (remainingMs / (room.turnSeconds * 1000)) * 100),
      )
    : 0;
  const timerColor =
    turnProgress > 50
      ? "bg-green-500"
      : turnProgress > 20
        ? "bg-amber-400"
        : "bg-red-500";

  return (
    <GameRoomHeader
      roomCode={roomCode}
      onCopyCode={onCopyCode}
    >
      <div className="mt-4">
        <p className="text-xs font-black uppercase tracking-widest text-slate-400">
          Turn
        </p>
        <p className="text-lg font-black">
          {room.game?.status === "finished"
            ? "Game over"
            : currentPlayer?.id === myId
              ? "Your turn"
              : `${currentPlayer?.name ?? "Player"}'s turn`}
        </p>
        <div
          className="relative inline-grid size-8 place-items-center text-slate-500"
          role="img"
          aria-label={`Bag: ${room.game?.bagCount ?? 0} tiles`}
        >
          <PaperBag className="size-8" />
          <span
            aria-hidden="true"
            className="absolute translate-y-0.5 text-[0.65rem] font-black leading-none"
          >
            {room.game?.bagCount ?? 0}
          </span>
        </div>
        {isTimedTurn && (
          <div className="mt-2 flex items-center gap-3">
            <div
              className="h-2.5 min-w-0 flex-1 overflow-hidden rounded-full bg-slate-200"
              role="progressbar"
              aria-label="Time left in this turn"
              aria-valuemin={0}
              aria-valuemax={room.turnSeconds}
              aria-valuenow={secondsLeft}
            >
              <div
                className={`h-full rounded-full transition-[width] duration-200 ease-linear ${timerColor}`}
                style={{ width: `${turnProgress}%` }}
              />
            </div>
            <span
              className="w-8 text-right text-xs font-black tabular-nums text-slate-500"
              aria-hidden="true"
            >
              {secondsLeft}s
            </span>
          </div>
        )}
      </div>
    </GameRoomHeader>
  );
}
