import { GameRoomHeader } from "@/components/games/GameRoomHeader";

import type { ScrabbleRoomView } from "./types";

type ScrabbleHudProps = {
  room: ScrabbleRoomView;
  myId: string;
  roomCode: string;
  onCopyCode: () => void;
  isTimedTurn: boolean;
  secondsLeft: number;
  turnProgress: number;
};

export function ScrabbleHud({
  room,
  myId,
  roomCode,
  onCopyCode,
  isTimedTurn,
  secondsLeft,
  turnProgress,
}: ScrabbleHudProps) {
  const currentPlayer = room.players.find((player) => player.isCurrent);
  const timerColor =
    turnProgress > 50
      ? "bg-green-500"
      : turnProgress > 20
        ? "bg-amber-400"
        : "bg-red-500";

  return (
    <GameRoomHeader
      className="border border-gray-300 dark:border-gray-600"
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
    </GameRoomHeader>
  );
}
