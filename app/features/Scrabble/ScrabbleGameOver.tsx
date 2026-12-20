import { RotateCcw } from "lucide-react";

import type { GameResult } from "../../../shared/scrabble/index.mjs";
import { Button } from "@/components/ui/Button";
import { Surface } from "@/components/ui/Surface";

import type { ScrabblePlayerView } from "./types";

type ScrabbleGameOverProps = {
  result: GameResult;
  players: ScrabblePlayerView[];
  isHost: boolean;
  onRestart: () => void;
  className?: string;
};

/** Placar final. Só o host recebe o botão de recomeçar. */
export function ScrabbleGameOver({
  result,
  players,
  isHost,
  onRestart,
  className = "",
}: ScrabbleGameOverProps) {
  const winners =
    result.winnerIds
      .map((id) => players.find((player) => player.id === id)?.name)
      .filter(Boolean)
      .join(", ") ?? "";

  return (
    <Surface title="Game over" className={`bg-amber-50 shadow-sm ${className}`}>
      <p className="text-lg font-black">
        {winners ? `${winners} won!` : "Game finished"}
      </p>
      <ul className="mt-2 space-y-1 text-sm">
        {players.map((player) => (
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
          onClick={onRestart}
        >
          Play again
        </Button>
      )}
    </Surface>
  );
}
