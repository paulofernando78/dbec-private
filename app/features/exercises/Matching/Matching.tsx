import { useEffect, useMemo, useState } from "react";
import { Check, Eye, EyeClosed, RotateCcw, X } from "lucide-react";

import { Button } from "@/components/ui/Button";
import { recordExerciseAttempt } from "@/utils/student-report";

export type MatchingPair = {
  left: string;
  right: string;
};

export type MatchingProps = {
  instruction?: string;
  pairs: readonly MatchingPair[];
  onCompletionChange?: (complete: boolean) => void;
};

const shuffleIndexes = (length: number) => {
  const indexes = Array.from({ length }, (_, index) => index);
  for (let index = indexes.length - 1; index > 0; index -= 1) {
    const target = Math.floor(Math.random() * (index + 1));
    [indexes[index], indexes[target]] = [indexes[target], indexes[index]];
  }
  return indexes;
};

export function Matching({
  instruction = "Associe os itens das duas colunas.",
  pairs,
  onCompletionChange,
}: MatchingProps) {
  const pairsSignature = JSON.stringify(pairs);
  const initialLeftOrder = useMemo(
    () => shuffleIndexes(pairs.length),
    // A assinatura representa uma nova lista de pares.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [pairsSignature],
  );
  const initialRightOrder = useMemo(
    () => shuffleIndexes(pairs.length),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [pairsSignature],
  );
  const [leftOrder, setLeftOrder] = useState(initialLeftOrder);
  const [rightOrder, setRightOrder] = useState(initialRightOrder);
  const [selectedLeft, setSelectedLeft] = useState<number | null>(null);
  const [matches, setMatches] = useState<Record<number, number>>({});
  const [checked, setChecked] = useState(false);
  const [showAnswers, setShowAnswers] = useState(false);

  useEffect(() => {
    setLeftOrder(initialLeftOrder);
    setRightOrder(initialRightOrder);
    setSelectedLeft(null);
    setMatches({});
    setChecked(false);
    setShowAnswers(false);
  }, [initialLeftOrder, initialRightOrder]);

  const connectRight = (rightIndex: number) => {
    if (selectedLeft === null || checked) return;
    onCompletionChange?.(false);
    setMatches((current) => ({
      ...Object.fromEntries(
        Object.entries(current).filter(
          ([leftPosition, matchedRight]) =>
            Number(leftPosition) === selectedLeft || matchedRight !== rightIndex,
        ),
      ),
      [selectedLeft]: rightIndex,
    }));
    setSelectedLeft(null);
  };

  const reset = () => {
    setLeftOrder(shuffleIndexes(pairs.length));
    setRightOrder(shuffleIndexes(pairs.length));
    setSelectedLeft(null);
    setMatches({});
    setChecked(false);
    setShowAnswers(false);
    onCompletionChange?.(false);
  };

  const isCorrectAt = (position: number) =>
    matches[position] !== undefined && matches[position] === leftOrder[position];

  const score = leftOrder.reduce(
    (total, _, position) => total + (isCorrectAt(position) ? 1 : 0),
    0,
  );
  const displayedRightOrder = showAnswers ? leftOrder : rightOrder;

  return (
    <div className="mb-4 grid gap-4">
      <p className="font-bold">{instruction}</p>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="grid content-start gap-2">
          {leftOrder.map((pairIndex, position) => {
            const pair = pairs[pairIndex];
            const isSelected = selectedLeft === position;
            const connectedRight = matches[position];
            const isCorrect = showAnswers || connectedRight === pairIndex;
            const isWrong =
              !showAnswers &&
              connectedRight !== undefined &&
              connectedRight !== pairIndex;

            return (
              <button
                key={`${pair.left}-${pairIndex}`}
                type="button"
                disabled={checked || showAnswers}
                aria-pressed={isSelected}
                onClick={() => setSelectedLeft(position)}
                className={[
                  "flex min-h-14 items-center rounded-xl border p-3 text-left transition-colors",
                  isSelected && !isCorrect && !isWrong && "border-blue-500 bg-blue-50",
                  isCorrect && "border-green-700 bg-green-600 text-white",
                  isWrong && "border-red-700 bg-red-600 text-white",
                  !isSelected &&
                    !isCorrect &&
                    !isWrong &&
                    "border-slate-300 bg-(--background)",
                ]
                  .filter(Boolean)
                  .join(" ")}
              >
                <span className="mr-2 inline-grid size-6 shrink-0 place-items-center">
                  {isCorrect ? (
                    <span className="grid size-6 place-items-center rounded-full bg-white text-green-700">
                      <Check className="size-4" />
                    </span>
                  ) : isWrong ? (
                    <span className="grid size-6 place-items-center rounded-full bg-white text-red-700">
                      <X className="size-4" />
                    </span>
                  ) : (
                    <span className="font-black">{position + 1}.</span>
                  )}
                </span>
                {pair.left}
              </button>
            );
          })}
        </div>

        <div className="grid content-start gap-2">
          {displayedRightOrder.map((pairIndex) => {
            const connectedLeft = Object.entries(matches).find(
              ([, rightIndex]) => rightIndex === pairIndex,
            )?.[0];
            const connectedPosition =
              connectedLeft === undefined ? undefined : Number(connectedLeft);
            const isCorrectMatch =
              showAnswers ||
              (connectedPosition !== undefined &&
                leftOrder[connectedPosition] === pairIndex);
            const isWrongMatch =
              !showAnswers &&
              connectedPosition !== undefined &&
              leftOrder[connectedPosition] !== pairIndex;

            return (
              <button
                key={`${pairs[pairIndex]?.right}-${pairIndex}`}
                type="button"
                disabled={checked || showAnswers || selectedLeft === null}
                onClick={() => connectRight(pairIndex)}
                className={[
                  "flex min-h-14 items-center rounded-xl border p-3 text-left disabled:cursor-not-allowed",
                  isCorrectMatch
                    ? "border-green-700 bg-green-600 text-white"
                    : isWrongMatch
                      ? "border-red-700 bg-red-600 text-white"
                      : "border-slate-300 bg-(--background) disabled:opacity-70",
                ].join(" ")}
              >
                {!showAnswers && connectedPosition !== undefined && (
                  <span
                    className={`mr-2 grid size-6 shrink-0 place-items-center rounded-full ${
                      isCorrectMatch
                        ? "bg-white text-green-700"
                        : isWrongMatch
                          ? "bg-white text-red-700"
                          : "bg-blue-600 text-sm font-black text-white"
                    }`}
                  >
                    {isCorrectMatch ? (
                      <Check className="size-4" />
                    ) : isWrongMatch ? (
                      <X className="size-4" />
                    ) : (
                      connectedPosition + 1
                    )}
                  </span>
                )}
                {pairs[pairIndex]?.right}
              </button>
            );
          })}
        </div>
      </div>

      {checked && (
        <p>
          <strong>Pontuação:</strong> {score} de {pairs.length}
        </p>
      )}

      <div className="flex gap-2">
        <Button
          variant="check"
          ariaLabel="Verificar associações"
          icon={<Check />}
          onClick={() => {
            setChecked(true);
            const allCorrect =
              pairs.length > 0 &&
              leftOrder.every((pairIndex, position) => matches[position] === pairIndex);
            onCompletionChange?.(allCorrect);
            recordExerciseAttempt(
              `${instruction} · ${pairs[0]?.left ?? ""}`,
              leftOrder.map((pairIndex, position) => {
                const matchedRight = matches[position];
                return {
                  question: pairs[pairIndex]?.left ?? "",
                  response:
                    matchedRight === undefined
                      ? "No answer"
                      : pairs[matchedRight]?.right ?? "",
                  correctAnswer: pairs[pairIndex]?.right ?? "",
                  correct: matchedRight === pairIndex,
                };
              }),
            );
          }}
        />
        <Button
          variant="answer"
          ariaLabel={showAnswers ? "Ocultar respostas" : "Mostrar respostas"}
          icon={showAnswers ? <EyeClosed /> : <Eye />}
          onClick={() => setShowAnswers((current) => !current)}
        />
        <Button
          variant="reset"
          ariaLabel="Recomeçar exercício"
          icon={<RotateCcw />}
          onClick={reset}
        />
      </div>
    </div>
  );
}
