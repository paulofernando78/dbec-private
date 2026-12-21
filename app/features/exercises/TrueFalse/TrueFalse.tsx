import { useEffect, useMemo, useRef, useState } from "react";

import { Button } from "@/components/ui/Button";
import { Image } from "@/components/ui/Image";

import { Check, RotateCcw, X } from "lucide-react";
import { recordExerciseAttempt } from "@/utils/student-report";

export type TrueFalseQuestion = {
  /** Frase exibida com a imagem, quando houver. */
  statement?: string;
  imgSrc?: string;
  imgAlt?: string;
  /** Resposta correta: `true` = botão True, `false` = botão False. */
  isTrue?: boolean;
};

export type TrueFalseExercise = {
  description?: string;
  questions?: TrueFalseQuestion[];
};

type TrueFalseProps = {
  showTitle?: boolean;
  exercise?: TrueFalseExercise;
  score?: boolean;
  onCompletionChange?: (complete: boolean) => void;
  className?: string;
  questionClassName?: string;
  /** Tempo (ms) em que o acerto fica visível antes de avançar. */
  advanceDelay?: number;
};

const OPTIONS = [
  { label: "True", value: true },
  { label: "False", value: false },
] as const;

export const TrueFalse = ({
  showTitle = true,
  exercise = {},
  score = true,
  onCompletionChange,
  className,
  questionClassName,
  advanceDelay = 700,
}: TrueFalseProps) => {
  const questions = useMemo(
    () => (Array.isArray(exercise.questions) ? exercise.questions : []),
    [exercise.questions],
  );
  const total = questions.length;

  const [currentIndex, setCurrentIndex] = useState(0);
  const [solved, setSolved] = useState<Record<number, boolean>>({});
  const [wrong, setWrong] = useState<Record<number, number[]>>({});
  const [firstAnswers, setFirstAnswers] = useState<Record<number, number>>({});
  const [feedback, setFeedback] = useState<"correct" | "wrong" | null>(null);
  const [completed, setCompleted] = useState(false);

  const recordedRef = useRef(false);

  const currentQuestion = questions[currentIndex];
  const currentSolved = Boolean(solved[currentIndex]);
  const currentWrong = wrong[currentIndex] ?? [];
  const solvedCount = questions.filter((_, index) => solved[index]).length;
  const allSolved = total > 0 && solvedCount === total;
  const showProgress = total > 1;
  const firstTryScore = questions.filter((question, index) => {
    const answer = firstAnswers[index];
    const selected = OPTIONS[answer];
    return selected !== undefined && question.isTrue === selected.value;
  }).length;

  useEffect(() => {
    if (!allSolved) return;

    if (!recordedRef.current) {
      recordedRef.current = true;
      recordExerciseAttempt(
        exercise.description ||
          `True or false: ${questions[0]?.statement ?? questions[0]?.imgAlt ?? ""}`,
        questions.map((question, index) => {
          const selected = OPTIONS[firstAnswers[index]];

          return {
            question:
              question.statement ?? question.imgAlt ?? `Question ${index + 1}`,
            response: selected?.label ?? "No answer",
            correctAnswer: question.isTrue ? "True" : "False",
            correct: selected ? selected.value === question.isTrue : false,
          };
        }),
      );
    }

    onCompletionChange?.(true);
  }, [allSolved]);

  useEffect(() => {
    if (!currentSolved) return;

    const timer = window.setTimeout(() => {
      if (currentIndex >= total - 1) {
        setCompleted(true);
        return;
      }

      setCurrentIndex((index) => index + 1);
      setFeedback(null);
    }, advanceDelay);

    return () => window.clearTimeout(timer);
  }, [currentSolved, currentIndex, total, advanceDelay]);

  const handleSelect = (optionIndex: number) => {
    if (currentSolved || currentWrong.includes(optionIndex)) return;

    const selected = OPTIONS[optionIndex];
    const question = questions[currentIndex];
    const isCorrect =
      typeof question?.isTrue === "boolean"
        ? question.isTrue === selected.value
        : true;

    setFirstAnswers((previous) =>
      previous[currentIndex] === undefined
        ? { ...previous, [currentIndex]: optionIndex }
        : previous,
    );

    if (isCorrect) {
      setSolved((previous) => ({ ...previous, [currentIndex]: true }));
      setFeedback("correct");
      return;
    }

    setWrong((previous) => ({
      ...previous,
      [currentIndex]: [...(previous[currentIndex] ?? []), optionIndex],
    }));
    setFeedback("wrong");
  };

  const handleReset = () => {
    setCurrentIndex(0);
    setSolved({});
    setWrong({});
    setFirstAnswers({});
    setFeedback(null);
    setCompleted(false);
    recordedRef.current = false;
    onCompletionChange?.(false);
  };

  if (!questions.length) return null;

  const header = (
    <header className="mb-4">
      {showTitle && <h3 className="text-lg font-bold mb-4">True or False</h3>}
      <p className="font-bold">
        Look at the picture. Is the sentence true or false?
      </p>
    </header>
  );

  if (completed) {
    return (
      <div className={[className].filter(Boolean).join(" ")}>
        {header}
        <div className="flex flex-col items-center gap-3 rounded-xl border border-green-200 bg-green-50 px-6 py-8 text-center">
          <span className="grid size-12 place-items-center rounded-full bg-green-600 text-white">
            <Check className="size-6" />
          </span>
          <p className="text-xl font-black text-green-900">Well done!</p>
          <p className="text-green-800">
            {total === 1
              ? "You answered the question."
              : `You answered all ${total} questions.`}
          </p>
          {score && (
            <p className="text-sm font-semibold text-green-700">
              First-try score: {firstTryScore} out of {total}
            </p>
          )}
          <div className="mt-1">
            <Button variant="reset" icon={<RotateCcw />} onClick={handleReset}>
              Try again
            </Button>
          </div>
        </div>
      </div>
    );
  }

  const correctIndex = currentQuestion?.isTrue === false ? 1 : 0;

  return (
    <div className={[className].filter(Boolean).join(" ")}>
      {header}

      {showProgress && (
        <div className="mb-4">
          <div className="mb-1.5 flex items-center justify-between text-xs font-semibold uppercase tracking-wide text-slate-500">
            <span>
              Question {currentIndex + 1} of {total}
            </span>
          </div>
          <div
            role="progressbar"
            aria-label="Quiz progress"
            aria-valuemin={0}
            aria-valuemax={total}
            aria-valuenow={solvedCount}
            className="h-2 overflow-hidden rounded-full bg-slate-200"
          >
            <div
              className="h-full rounded-full bg-(--green-7) transition-[width] duration-500 ease-out"
              style={{ width: `${(solvedCount / total) * 100}%` }}
            />
          </div>
        </div>
      )}

      <div
        key={currentIndex}
        className={[
          "quiz-question-enter flex flex-col items-center gap-4",
          questionClassName,
        ]
          .filter(Boolean)
          .join(" ")}
      >
        {currentQuestion?.imgSrc && (
          <Image
            src={currentQuestion.imgSrc}
            alt={currentQuestion.imgAlt ?? ""}
            width={300}
            height={300}
            className="object-contain"
          />
        )}

        {currentQuestion?.statement && (
          <p className="text-center text-lg font-semibold leading-snug">
            {currentQuestion.statement}
          </p>
        )}

        <div className="grid w-full max-w-sm grid-cols-2 gap-3">
          {OPTIONS.map((option, optionIndex) => {
            const isCorrectChoice = currentSolved && optionIndex === correctIndex;
            const isWrongChoice = currentWrong.includes(optionIndex);

            return (
              <Button
                key={option.label}
                fullWidth
                ariaLabel={option.label}
                ariaDisabled={currentSolved}
                pressed={isCorrectChoice}
                icon={
                  isCorrectChoice ? (
                    <Check />
                  ) : isWrongChoice ? (
                    <X />
                  ) : undefined
                }
                onClick={() => handleSelect(optionIndex)}
                className={[
                  "transition-[filter,opacity] duration-150",
                  isCorrectChoice
                    ? "[--button-border:#15803d] [--button-inner-start:#16a34a] [--button-inner-end:#22c55e] [--button-outer-start:#22c55e] [--button-outer-end:#15803d] [--button-text:#fff] [--button-icon:#fff]"
                    : isWrongChoice
                      ? "[--button-border:#b91c1c] [--button-inner-start:#dc2626] [--button-inner-end:#ef4444] [--button-outer-start:#ef4444] [--button-outer-end:#b91c1c] [--button-text:#fff] [--button-icon:#fff]"
                      : currentSolved
                        ? "opacity-55"
                        : "",
                ]
                  .filter(Boolean)
                  .join(" ")}
              >
                {option.label}
              </Button>
            );
          })}
        </div>
      </div>

      <span className="sr-only" aria-live="polite">
        {feedback === "correct"
          ? "Correct!"
          : feedback === "wrong"
            ? "Try again."
            : ""}
      </span>
    </div>
  );
};

export default TrueFalse;
