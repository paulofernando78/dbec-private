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

  return (
    <Card className="bg-(--surface) shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3">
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

        <div className="text-right">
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
        </div>

        <Button
          ariaLabel="Leave game"
          icon={<LogOut />}
          variant="reset"
          onClick={onLeave}
        />
      </div>

      <div className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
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
