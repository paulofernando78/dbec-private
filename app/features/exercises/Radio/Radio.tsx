import { useEffect, useRef, useState } from "react";

import { Button } from "@/components/ui/Button";
import { Image } from "@/components/ui/Image";
import { Text } from "@/components/content/Text";

import type { RichContent } from "@/helpers/content";

import { Check, RotateCcw, X, ArrowRight } from "lucide-react";
import { recordExerciseAttempt } from "@/utils/student-report";

const LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

type RadioOption = {
  option?: string;
  isCorrect?: boolean;
};

type RadioQuestion = {
  question?: string | RichContent;
  options?: RadioOption[];
  imgSrc?: string;
  imgAlt?: string;
};

type RadioExercise = {
  description?: string;
  questions?: RadioQuestion[];
};

type RadioProps = {
  instruction?: string;
  exercise?: RadioExercise;
  score?: boolean;
  onCompletionChange?: (complete: boolean) => void;
  className?: string;
  questionClassName?: string;
};

const plainText = (question: RadioQuestion | undefined, index: number) => {
  if (typeof question?.question === "string") return question.question;

  return (
    question?.question
      ?.map((part) => (typeof part === "string" ? part : (part.part ?? "")))
      .join("") || `Question ${index + 1}`
  );
};

const hasCorrectOption = (question: RadioQuestion) =>
  Boolean(question.options?.some((option) => option.isCorrect));

const RadioComponent = ({
  instruction,
  exercise = {},
  score = true,
  onCompletionChange,
  className,
  questionClassName,
}: RadioProps) => {
  const questions = Array.isArray(exercise.questions) ? exercise.questions : [];
  const total = questions.length;

  const [currentIndex, setCurrentIndex] = useState(0);
  const [solved, setSolved] = useState<Record<number, boolean>>({});
  const [wrong, setWrong] = useState<Record<number, number[]>>({});
  const [firstAnswers, setFirstAnswers] = useState<Record<number, number>>({});
  const [feedback, setFeedback] = useState<"correct" | "wrong" | null>(null);
  const [completed, setCompleted] = useState(false);

  const recordedRef = useRef(false);

  const currentQuestion = questions[currentIndex];
  const currentOptions = currentQuestion?.options ?? [];
  const currentSolved = Boolean(solved[currentIndex]);
  const currentWrong = wrong[currentIndex] ?? [];
  const solvedCount = questions.filter((_, index) => solved[index]).length;
  const allSolved = total > 0 && solvedCount === total;
  const showProgress = total > 1;
  const firstTryScore = questions.filter(
    (question, index) => {
      const answer = firstAnswers[index];
      return (
        answer !== undefined && Boolean(question.options?.[answer]?.isCorrect)
      );
    },
  ).length;

  useEffect(() => {
    if (!allSolved) return;

    if (!recordedRef.current) {
      recordedRef.current = true;
      recordExerciseAttempt(
        instruction || exercise.description || `Multiple choice: ${plainText(questions[0], 0)}`,
        questions.map((question, index) => {
          const answer = firstAnswers[index];
          const selectedOption = question.options?.[answer ?? -1];

          return {
            question: plainText(question, index),
            response: selectedOption?.option ?? "No answer",
            correctAnswer:
              question.options?.find((option) => option.isCorrect)?.option ?? "",
            correct: Boolean(selectedOption?.isCorrect),
          };
        }),
      );
    }

    onCompletionChange?.(true);
  }, [allSolved]);

  const handleSelect = (optionIndex: number) => {
    if (currentSolved || currentWrong.includes(optionIndex)) return;

    const selectedOption = currentOptions[optionIndex];
    const isCorrect = hasCorrectOption(currentQuestion)
      ? Boolean(selectedOption?.isCorrect)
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

  const handleNext = () => {
    if (!currentSolved) return;

    if (currentIndex >= total - 1) {
      setCompleted(true);
      return;
    }

    setCurrentIndex((index) => index + 1);
    setFeedback(null);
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

  if (completed) {
    return (
      <div className={[className].filter(Boolean).join(" ")}>
        {instruction && <p className="mb-4 font-bold">{instruction}</p>}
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

  return (
    <div className={[className].filter(Boolean).join(" ")}>
      {instruction && <p className="mb-4 font-bold">{instruction}</p>}

      {showProgress && (
        <div className="mb-4">
          <div className="mb-1.5 flex items-center justify-between text-xs font-bold uppercase tracking-wide text-slate-500">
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
            className="h-2 overflow-hidden rounded-full bg-(--surface)"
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
          "quiz-question-enter flex flex-col items-start gap-4 min-[500px]:flex-row",
          questionClassName,
        ]
          .filter(Boolean)
          .join(" ")}
      >
        {currentQuestion.imgSrc && (
          <div>
            <Image
              src={currentQuestion.imgSrc}
              alt={currentQuestion.imgAlt ?? ""}
              width={200}
              height={200}
            />
          </div>
        )}

        <div className="w-full min-w-0 flex-1">
          <div className="mb-3 text-lg font-semibold leading-snug">
            {Array.isArray(currentQuestion.question) ? (
              <Text as="span" value={currentQuestion.question} />
            ) : (
              <span>{currentQuestion.question}</span>
            )}
          </div>

          <div className="grid gap-2">
            {currentOptions.map((option, optionIndex) => {
              const isCorrectChoice = currentSolved && Boolean(option.isCorrect);
              const isWrongChoice = currentWrong.includes(optionIndex);
              const isMuted = currentSolved && !isCorrectChoice && !isWrongChoice;

              return (
                <Button
                  key={optionIndex}
                  variant="list"
                  ariaLabel={`Choose ${option.option ?? LETTERS[optionIndex]}`}
                  ariaDisabled={currentSolved}
                  pressed={isCorrectChoice}
                  onClick={() => handleSelect(optionIndex)}
                  className={[
                    "border px-4 py-3 transition-[background-color,border-color,color,opacity] duration-150",
                    isCorrectChoice
                      ? "border-green-700! bg-green-600! text-white! hover:bg-green-600!"
                      : isWrongChoice
                        ? "border-red-700! bg-red-600! text-white! hover:bg-red-600!"
                        : isMuted
                          ? "border-slate-200! bg-(--background)! opacity-55 hover:bg-(--background)!"
                          : "border-(--button-border) bg-(--background) hover:border-slate-400 hover:shadow-sm",
                  ]
                    .filter(Boolean)
                    .join(" ")}
                >
                  <span
                    className={[
                      "grid size-9 shrink-0 place-items-center rounded-full border text-sm font-black [--button-icon:currentColor]",
                      isCorrectChoice
                        ? "border-transparent bg-white text-green-700"
                        : isWrongChoice
                          ? "border-transparent bg-white text-red-700"
                          : "border-slate-300 bg-(--surface) text-slate-500",
                    ]
                      .filter(Boolean)
                      .join(" ")}
                  >
                    {isCorrectChoice ? (
                      <Check />
                    ) : isWrongChoice ? (
                      <X />
                    ) : (
                      LETTERS[optionIndex] ?? optionIndex + 1
                    )}
                  </span>
                  <span className="min-w-0 flex-1">{option.option}</span>
                </Button>
              );
            })}
          </div>

          <div className="mt-4 flex justify-end">
            <Button
              icon={<ArrowRight />}
              onClick={handleNext}
              disabled={!currentSolved}
              className={currentSolved ? "" : "opacity-45!"}
            >
              Next
            </Button>
          </div>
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

export const Radio = Object.assign(RadioComponent, {
  compactCardBottom: true as const,
});
