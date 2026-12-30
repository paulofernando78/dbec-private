import { Sparkles } from "lucide-react";

import type {
  AnalyzePlayResult,
  ScoreBreakdown,
} from "../../../shared/scrabble/index.mjs";
import { Surface } from "@/components/ui/Surface";

type ScrabbleMoveSummaryProps = {
  isLexiconReady: boolean;
  hasPlacements: boolean;
  preview: AnalyzePlayResult | null;
  draftScore: ScoreBreakdown | null;
  className?: string;
};

const ScorePreview = ({
  score,
  provisional = false,
}: {
  score: ScoreBreakdown;
  provisional?: boolean;
}) => (
  <div>
    <div className="flex items-center justify-between gap-2">
      <p
        className={`text-3xl font-black tabular-nums ${
          provisional ? "text-amber-700" : ""
        }`}
      >
        {score.total}
      </p>
      {score.bingo > 0 && (
        <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2 py-1 text-xs font-black text-amber-800">
          <Sparkles className="size-3" /> Bingo +{score.bingo}
        </span>
      )}
    </div>
    <ul className="mt-3 space-y-1 text-sm">
      {score.words.map((word) => (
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
);

/** Resumo da jogada em construção: pontuação, palavras formadas ou o erro. */
export function ScrabbleMoveSummary({
  isLexiconReady,
  hasPlacements,
  preview,
  draftScore,
  className = "",
}: ScrabbleMoveSummaryProps) {
  return (
    <Surface title="Your move" className={`border border-gray-300 bg-(--surface) shadow-sm dark:border-gray-600 ${className}`}>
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
        <ScorePreview score={preview.score} />
      ) : (
        <div className="space-y-3">
          {draftScore && draftScore.words.length > 0 && (
            <div>
              <ScorePreview score={draftScore} provisional />
              <p className="mt-2 text-xs font-semibold text-slate-500">
                Provisional score — finish a valid move to play it.
              </p>
            </div>
          )}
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
