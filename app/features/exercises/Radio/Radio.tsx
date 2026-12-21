import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";

import { Button } from "@/components/ui/Button";
import { Image } from "@/components/ui/Image";
import { Text } from "@/components/content/Text";

import type { RichContent } from "@/helpers/content";

import { Check, RotateCcw, X, ArrowRight } from "lucide-react";
import { recordExerciseAttempt } from "@/utils/student-report";
import { shuffleOptions as randomizeOptions } from "@/utils/shuffle";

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
  /** Desliga a randomização só nesta pergunta. */
  shuffleOptions?: boolean;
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
  /**
   * Embaralha a ordem das opções (padrão ligado). "All of the above" e
   * "None of the above" continuam sempre por último.
   */
  shuffleOptions?: boolean;
  /**
   * Modo embutido (vídeo Edpuzzle/TED-Ed): mostra uma pergunta por vez, sem
   * progresso, Next, tela final ou registro próprio. O consumidor controla o
   * que acontece ao acertar.
   */
  embedded?: boolean;
  /** Rótulo acima da pergunta no modo embutido ("Question 2 of 5"). */
  questionLabel?: string;
  /** A pergunta já foi respondida ao montar (stop revisitado). */
  initiallySolved?: boolean;
  /** Opções erradas já escolhidas ao montar (stop revisitado). */
  initialWrongOptions?: readonly number[];
  /** Chamado ao acertar, com o índice da opção escolhida. */
  onCorrect?: (optionIndex: number) => void;
  /** Chamado ao errar, com o índice da opção escolhida. */
  onWrongOption?: (optionIndex: number) => void;
  /** Conteúdo mostrado quando a pergunta está resolvida (ex.: Continue). */
  solvedContent?: ReactNode;
  /** Conteúdo mostrado quando a pergunta ainda não foi resolvida (ex.: Rewatch e Skip). */
  unsolvedContent?: ReactNode;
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
  shuffleOptions = true,
  embedded = false,
  questionLabel,
  initiallySolved = false,
  initialWrongOptions,
  onCorrect,
  onWrongOption,
  solvedContent,
  unsolvedContent,
}: RadioProps) => {
  const sourceQuestions = Array.isArray(exercise.questions)
    ? exercise.questions
    : [];
  // A ordem é sorteada uma vez por montagem; responder não reembaralha, e um render do pai com as mesmas perguntas mantém a ordem sorteada.
  const questionsSignature = JSON.stringify(sourceQuestions);
  const questions = useMemo(
    () =>
      sourceQuestions.map((question) => {
        const options = question.options;

        if (
          !shuffleOptions ||
          question.shuffleOptions === false ||
          !options ||
          options.length < 2
        ) {
          return question;
        }

        return { ...question, options: randomizeOptions(options) };
      }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [questionsSignature, shuffleOptions],
  );
  const total = questions.length;

  const [currentIndex, setCurrentIndex] = useState(0);
  const [solved, setSolved] = useState<Record<number, boolean>>(
    (): Record<number, boolean> =>
      embedded && initiallySolved ? { 0: true } : {},
  );
  const [wrong, setWrong] = useState<Record<number, number[]>>(
    (): Record<number, number[]> =>
      embedded && initialWrongOptions?.length
        ? { 0: [...initialWrongOptions] }
        : {},
  );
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
  const showProgress = total > 1 && !embedded;
  const firstTryScore = questions.filter(
    (question, index) => {
      const answer = firstAnswers[index];
      return (
        answer !== undefined && Boolean(question.options?.[answer]?.isCorrect)
      );
    },
  ).length;

  useEffect(() => {
    // No modo embutido o registro é responsabilidade de quem consome.
    if (embedded || !allSolved) return;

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

      if (embedded) {
        onCorrect?.(optionIndex);
        return;
      }

      // Com uma pergunta só não existe Next: acertar já encerra o quiz.
      if (total === 1) setCompleted(true);
      return;
    }

    setWrong((previous) => ({
      ...previous,
      [currentIndex]: [...(previous[currentIndex] ?? []), optionIndex],
    }));
    setFeedback("wrong");
    onWrongOption?.(optionIndex);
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

  if (!embedded && completed) {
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
          {embedded && questionLabel && (
            <p className="mb-2 text-xs font-bold uppercase tracking-wide text-slate-500">
              {questionLabel}
            </p>
          )}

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
              const isMuted =
                currentSolved && !isCorrectChoice && !isWrongChoice;

              return (
                <Button
                  key={optionIndex}
                  variant="list"
                  ariaLabel={`Choose ${option.option ?? LETTERS[optionIndex]}`}
                  ariaDisabled={currentSolved}
                  pressed={isCorrectChoice}
                  onClick={() => handleSelect(optionIndex)}
                  className={[
                    "border p-3 transition-[background-color,border-color,color,opacity] duration-150",
                    isCorrectChoice
                      ? "border-green-700! bg-green-600! text-white! hover:bg-green-600!"
                      : isWrongChoice
                        ? "border-red-700! bg-red-600! text-white! hover:bg-red-600!"
                        : isMuted
                          ? "border-slate-200! bg-(--white)! opacity-55 hover:bg-(--white)!"
                          : "border-(--button-border) bg-(--white) hover:border-slate-400 hover:shadow-sm",
                  ]
                    .filter(Boolean)
                    .join(" ")}
                >
                  {/* `self-start` mantém o selo alinhado ao topo da alternativa.
                      Com `items-center`, alternativas de 1, 2 ou 3 linhas
                      deixariam o A/B/C em alturas diferentes entre si. */}
                  <span
                    className={[
                      "grid size-9 shrink-0 self-start place-items-center rounded-full border text-sm font-black [--button-icon:currentColor]",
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
                  <span className="min-w-0 flex-1 leading-6">
                    {option.option}
                  </span>
                </Button>
              );
            })}
          </div>

          {embedded && (
            <div
              className="mt-3 min-h-6 text-sm font-semibold"
              aria-live="polite"
            >
              {currentSolved ? (
                (solvedContent ?? (
                  <span className="text-green-700">Correct!</span>
                ))
              ) : unsolvedContent != null ? (
                unsolvedContent
              ) : currentWrong.length > 0 ? (
                <span className="text-red-600">Try again.</span>
              ) : null}
            </div>
          )}

          {/* Uma pergunta única (por exemplo, o gist do TED-Ed) não tem
              próxima: o botão Next só faz sentido com mais de uma pergunta. */}
          {total > 1 && !embedded && (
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
          )}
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
