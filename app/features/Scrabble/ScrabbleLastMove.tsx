import { Surface } from "@/components/ui/Surface";

import type { ScrabbleMove, ScrabblePlayerView } from "./types";

type ScrabbleLastMoveProps = {
  lastMove: ScrabbleMove | null;
  players: ScrabblePlayerView[];
  className?: string;
};

/** Última jogada da mesa, em uma linha por palavra que pontuou. */
export function ScrabbleLastMove({
  lastMove,
  players,
  className = "",
}: ScrabbleLastMoveProps) {
  return (
    <Surface title="Last move" className={`border border-gray-300 bg-(--surface) shadow-sm dark:border-gray-600 ${className}`}>
      {!lastMove ? (
        <p className="text-sm text-slate-500">No moves yet.</p>
      ) : lastMove.type === "play" ? (
        <div>
          <p className="text-sm font-semibold text-slate-500">
            {players.find((player) => player.id === lastMove.playerId)?.name ??
              "Player"}{" "}
            scored {lastMove.score}
          </p>
          <ul className="mt-2 space-y-1 text-sm">
            {lastMove.words.map((word) => (
              <li
                key={`${word.direction}-${word.row}-${word.col}`}
                className="flex items-baseline justify-between gap-2"
              >
                <span className="font-black tracking-wide">{word.word}</span>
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
    </Surface>
  );
}
