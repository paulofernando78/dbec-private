import { useEffect, useRef, useState } from "react";
import { Bot, Copy, LogOut, Users } from "lucide-react";

import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";

import type { ScramblePlayerView, ScrambleRoomView } from "./types";

type ScrambleHudProps = {
  room: ScrambleRoomView;
  myId: string;
  roomCode: string;
  onCopyCode: () => void;
  onLeave: () => void;
};

export function ScrambleHud({
  room,
  myId,
  roomCode,
  onCopyCode,
  onLeave,
}: ScrambleHudProps) {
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
    <Card className="bg-(--surface) shadow-sm">
      <div className="flex items-start justify-between gap-2">
        <div>
          <p className="text-xs font-black uppercase tracking-widest text-slate-400">
            Room
          </p>
          <div className="flex items-center gap-2">
            <span className="text-2xl font-black tracking-[0.2em] tabular-nums">
              {roomCode}
            </span>
            <Button
              ariaLabel="Copy room code"
              icon={<Copy />}
              onClick={onCopyCode}
              className="size-9! p-1!"
            />
          </div>
        </div>

        <Button
          ariaLabel="Leave game"
          icon={<LogOut />}
          variant="reset"
          onClick={onLeave}
        />
      </div>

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
        <p className="text-xs text-slate-500">
          Bag: {room.game?.bagCount ?? 0} tiles
        </p>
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

      <div className="mt-4 grid gap-2 sm:grid-cols-2 xl:grid-cols-1">
        {room.players.map((player: ScramblePlayerView) => (
          <div
            key={player.id}
            className={`rounded-xl p-3 ${
              player.isCurrent
                ? "bg-amber-100 text-slate-900 ring-2 ring-amber-400"
                : "bg-(--background)"
            }`}
          >
            <div className="flex items-center gap-2">
              {player.kind === "bot" ? (
                <Bot className="size-4 text-slate-500" />
              ) : (
                <Users className="size-4 text-slate-500" />
              )}
              <span className="min-w-0 flex-1 truncate font-bold">
                {player.name}
                {player.id === myId ? " (you)" : ""}
              </span>
              <span className="text-lg font-black tabular-nums">
                {player.score}
              </span>
            </div>
            <p className="mt-1 text-xs text-slate-500">
              {player.rackCount} tiles
              {player.kind === "bot" ? ` · ${player.botLevel ?? "medium"}` : ""}
              {!player.connected ? " · offline" : ""}
            </p>
          </div>
        ))}
      </div>
    </Card>
  );
}
