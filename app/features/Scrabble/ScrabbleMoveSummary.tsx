import { Sparkles } from "lucide-react";

import type { AnalyzePlayResult } from "../../../shared/scrabble/index.mjs";
import { Surface } from "@/components/ui/Surface";

type ScrabbleMoveSummaryProps = {
  isLexiconReady: boolean;
  hasPlacements: boolean;
  preview: AnalyzePlayResult | null;
  className?: string;
};

/** Resumo da jogada em construção: pontuação, palavras formadas ou o erro. */
export function ScrabbleMoveSummary({
  isLexiconReady,
  hasPlacements,
  preview,
  className = "",
}: ScrabbleMoveSummaryProps) {
  return (
    <Surface title="Your move" className={`bg-(--surface) shadow-sm ${className}`}>
      {!isLexiconReady ? (
        <p className="text-sm text-slate-500">Loading the word list…</p>
      ) : !hasPlacements ? (
        <div className="space-y-2 text-sm text-slate-500">
          <p>Select a tile, then tap a square.</p>
          <p>
            The first word must cover the center and use at least two tiles.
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
                <span className="font-black tracking-wide">{word.word}</span>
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
              <p className="text-sm text-slate-500">Word: {preview.details.word}</p>
            )}
        </div>
      )}
    </Surface>
  );
}
