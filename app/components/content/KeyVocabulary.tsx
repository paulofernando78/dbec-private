import { useEffect, useRef, useState } from "react";
import { RotateCcw } from "lucide-react";

import { Audio } from "@/components/ui/Audio";
import { Button } from "@/components/ui/Button";
import { dictionary } from "@/helpers/content";
import { useSession } from "@/hooks/useSession";
import {
  dictionaryImages,
  loadDictionaryWord,
} from "@/utils/loadDictionaryWord";
import { shuffle } from "@/utils/shuffle";
import {
  dictionaryTtsFolder,
  ttsAudioName,
  ttsAudioUrl,
} from "@/utils/tts-audio-url";
import { Surface } from "@/components/ui/Surface";

export type KeyVocabularyWord = {
  word: string;
  /** Índice da imagem do verbete no dicionário (padrão `0`). */
  img?: number;
  /** Imagem própria da lesson; tem prioridade sobre a imagem do dicionário. */
  src?: string;
  alt?: string;
};

export type KeyVocabularyGroup = {
  /** Ex.: `"Verbs"`, `"Nouns"`, `"Adjectives"`. */
  heading?: string;
  words: readonly (string | KeyVocabularyWord)[];
};

type KeyVocabularyProps = {
  groups: readonly KeyVocabularyGroup[];
  id?: string;
  className?: string;
  /** Avisa quando o aluno acertou todas as palavras (e ao reiniciar). */
  onCompletionChange?: (complete: boolean) => void;
};

type KeyVocabularyOption = {
  option: string;
  isCorrect?: boolean;
};

type KeyVocabularyQuestion = {
  word: string;
  imgSrc: string;
  imgAlt?: string;
  question?: string;
  options: KeyVocabularyOption[];
};

const skeletonPulse = "animate-pulse rounded-md bg-slate-200 dark:bg-slate-700";

/** Placeholder com a mesma altura do quiz para não haver shift ao carregar. */
function KeyVocabularySkeleton({ optionCount }: { optionCount: number }) {
  return (
    <div aria-hidden="true" className="grid items-start gap-6 md:grid-cols-2">
      <div>
        <div className={`${skeletonPulse} aspect-square w-full rounded-lg`} />
        <div className="mt-3">
          <div className="mb-1.5 flex justify-end">
            <div className={`${skeletonPulse} h-5 w-32`} />
          </div>
          <div className="h-2.5 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700" />
        </div>
        <div className={`${skeletonPulse} mt-3 h-29.25 rounded-lg`} />
      </div>

      <div className="flex flex-col items-start gap-2">
        {Array.from({ length: optionCount }, (_, index) => (
          <div key={index} className="flex w-full gap-2">
            <div className={`${skeletonPulse} size-14 shrink-0 rounded-xl`} />
            <div className={`${skeletonPulse} h-14 flex-1 rounded-xl`} />
          </div>
        ))}
      </div>
    </div>
  );
}

/**
 * Bloco “Key Vocabulary” das lessons: o quiz de imagens, com a imagem da
 * palavra à esquerda, as opções à direita e o significado por baixo.
 * A imagem vem de `imgs` do verbete (imagem geral, normalizada por
 * `dictionaryImages`) ou, se não houver, de `examples[img].img`.
 */
export function KeyVocabulary({
  groups,
  id,
  className = "",
  onCompletionChange,
}: KeyVocabularyProps) {
  const session = useSession();
  const words = groups.flatMap((group) =>
    group.words.map((entry) => {
      const { word, img, src, alt } =
        typeof entry === "string"
          ? { word: entry, img: 0, src: undefined, alt: undefined }
          : entry;

      return { word, img: img ?? 0, src, alt };
    }),
  );
  const wordsSignature = JSON.stringify(words);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [isCorrect, setIsCorrect] = useState(false);
  const [isFeedbackVisible, setIsFeedbackVisible] = useState(false);
  const [completed, setCompleted] = useState(false);
  // Palavras que o aluno já acertou: continuam aparecendo como opções nas
  // perguntas seguintes, mas com opacidade reduzida para mostrar que já foram
  // escolhidas.
  const [answeredWords, setAnsweredWords] = useState<Set<string>>(new Set());
  const [meaning, setMeaning] = useState<string>("");
  const [questions, setQuestions] = useState<KeyVocabularyQuestion[]>([]);
  const restartButtonRef = useRef<HTMLDivElement | null>(null);
  const feedbackTimeoutRef = useRef<number | null>(null);
  const celebratedRef = useRef(false);

  const currentQuestion = questions[currentIndex];
  const completedQuestions = Math.min(
    questions.length,
    currentIndex + (isCorrect ? 1 : 0),
  );
  const progressPercentage = questions.length
    ? (completedQuestions / questions.length) * 100
    : 0;

  useEffect(
    () => () => {
      if (feedbackTimeoutRef.current) {
        window.clearTimeout(feedbackTimeoutRef.current);
      }
    },
    [],
  );

  const completionRef = useRef(onCompletionChange);
  completionRef.current = onCompletionChange;

  useEffect(() => {
    completionRef.current?.(completed);
  }, [completed]);

  useEffect(() => {
    if (!completed) {
      celebratedRef.current = false;
      return;
    }

    if (celebratedRef.current) return;
    celebratedRef.current = true;

    const frame = window.requestAnimationFrame(async () => {
      const buttonRect = restartButtonRef.current?.getBoundingClientRect();
      if (!buttonRect) return;

      const { default: confetti } = await import("@hiseb/confetti");

      confetti({
        position: {
          x: buttonRect.left + buttonRect.width / 2,
          y: buttonRect.top + buttonRect.height / 2,
        },
        count: 140,
        size: 1,
        velocity: 220,
        fade: false,
        color: ["#22c55e", "#3b82f6", "#eab308", "#f97316", "#a855f7"],
      });
    });

    return () => window.cancelAnimationFrame(frame);
  }, [completed]);

  useEffect(() => {
    if (!words.length) {
      setQuestions([]);
      return;
    }

    let active = true;

    const generateQuestions = async () => {
      const entries = await Promise.all(
        words.map(({ word }) => loadDictionaryWord(word)),
      );

      const nextQuestions = words.flatMap((item, index) => {
        const dictionaryEntry = entries[index];
        const imageIndex = item.img ?? 0;
        const image = item.src
          ? { src: item.src, alt: item.alt }
          : (dictionaryImages(dictionaryEntry)[imageIndex] ??
            dictionaryEntry?.examples?.[imageIndex]?.img);

        const optionCount = Math.min(8, words.length);
        const distractorIndexes = shuffle(
          words
            .map((_, wordIndex) => wordIndex)
            .filter((wordIndex) => wordIndex !== index),
        ).slice(0, optionCount - 1);
        const optionIndexes = shuffle([index, ...distractorIndexes]);

        return [
          {
            word: item.word,
            imgSrc: image?.src
              ? item.src
                ? image.src
                : dictionary(image.src)
              : "",
            imgAlt: image?.alt ?? item.word,
            options: optionIndexes.map((wordIndex) => ({
              option: words[wordIndex].word,
              isCorrect: wordIndex === index,
            })),
          },
        ];
      });

      if (active) {
        setCurrentIndex(0);
        setAnsweredWords(new Set());
        setQuestions(shuffle(nextQuestions));
      }
    };

    generateQuestions();

    return () => {
      active = false;
    };
    // `wordsSignature` resume a lista de palavras da secção.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [wordsSignature]);

  useEffect(() => {
    let active = true;

    const loadMeaning = async () => {
      if (!currentQuestion?.word) {
        setMeaning("");
        return;
      }

      const dictionaryEntry = await loadDictionaryWord(currentQuestion.word);
      if (active) setMeaning(dictionaryEntry?.enDefinition ?? "");
    };

    loadMeaning();

    return () => {
      active = false;
    };
  }, [currentQuestion?.word]);

  useEffect(() => {
    if (!isCorrect) return;

    const timeout = window.setTimeout(() => {
      if (currentIndex === questions.length - 1) {
        setCompleted(true);
        return;
      }

      setCurrentIndex((index) => index + 1);
      setSelectedIndex(null);
      setIsCorrect(false);
    }, 1300);

    return () => window.clearTimeout(timeout);
  }, [currentIndex, isCorrect, questions.length]);

  const selectOption = (optionIndex: number) => {
    if (!currentQuestion || isCorrect) return;

    const option = currentQuestion.options[optionIndex];
    const correct = Boolean(option?.isCorrect);

    setSelectedIndex(optionIndex);
    setIsCorrect(correct);
    setIsFeedbackVisible(true);

    if (correct) {
      setAnsweredWords((current) =>
        new Set(current).add(currentQuestion.word.toLowerCase()),
      );
    }

    if (feedbackTimeoutRef.current) {
      window.clearTimeout(feedbackTimeoutRef.current);
    }
    feedbackTimeoutRef.current = window.setTimeout(() => {
      setIsFeedbackVisible(false);
    }, 1400);
  };

  const reset = () => {
    setCurrentIndex(0);
    setSelectedIndex(null);
    setIsCorrect(false);
    setIsFeedbackVisible(false);
    setAnsweredWords(new Set());
    setCompleted(false);
  };

  return (
    <Surface
      as="section"
      id={id}
      className={`${className} scroll-mt-4`}
    >
      {!completed && (
        <p className="mb-4 font-semibold">
          {currentQuestion?.question ??
            "Describe what you see and match the picture with the word."}
        </p>
      )}

      {!currentQuestion ? (
        <KeyVocabularySkeleton optionCount={Math.min(8, words.length)} />
      ) : completed ? (
        <div className="flex flex-col items-center gap-4 rounded-lg border border-gray-300 p-6">
          <p className="font-bold text-green-700">
            Great job! You completed all {questions.length} questions.
          </p>
          <div ref={restartButtonRef}>
            <Button variant="reset" icon={<RotateCcw />} onClick={reset} />
          </div>
        </div>
      ) : (
        <div className="grid items-start gap-6 md:grid-cols-2">
          <div>
            <div className="relative aspect-square w-full overflow-hidden rounded-lg border border-gray-300 bg-white">
              {currentQuestion.imgSrc ? (
                <img
                  src={currentQuestion.imgSrc}
                  alt={currentQuestion.imgAlt ?? ""}
                  className="block h-full w-full object-contain"
                />
              ) : (
                <div
                  aria-hidden="true"
                  className="h-full w-full animate-pulse rounded-md bg-slate-200 dark:bg-slate-700"
                />
              )}
              {selectedIndex !== null && isFeedbackVisible && (
                <div className="pointer-events-none absolute inset-0 grid place-items-center bg-black/10 p-4 backdrop-blur-[1px]">
                  <div
                    className={`flex items-center gap-2 rounded-full bg-(--surface) px-5 py-3 text-lg font-black shadow-2xl ring-1 ${
                      isCorrect
                        ? "text-green-700 ring-green-300"
                        : "text-red-700 ring-red-300"
                    }`}
                  >
                    <span>{isCorrect ? "Correct!" : "Try again."}</span>
                  </div>
                </div>
              )}
            </div>

            <div className="mt-3">
              <div className="mb-1.5 flex text-xs font-semibold text-slate-500 uppercase">
                <span>
                  {completedQuestions} of {questions.length} completed
                </span>
              </div>
              <div
                role="progressbar"
                aria-label="Quiz progress"
                aria-valuemin={0}
                aria-valuemax={questions.length}
                aria-valuenow={completedQuestions}
                className="h-2.5 overflow-hidden rounded-full bg-slate-200"
              >
                <div
                  className="h-full rounded-full bg-green-500 transition-[width] duration-500 ease-out"
                  style={{ width: `${progressPercentage}%` }}
                />
              </div>
            </div>

            {/* Altura fixa para o quiz não mudar de altura entre palavras. */}
            <p className="mt-3 h-29.25 overflow-y-auto rounded-lg border border-gray-300 p-3">
              {meaning && (
                <>
                  <strong>Meaning:</strong> {meaning}
                </>
              )}
            </p>
          </div>

          <div className="min-w-0">
            <div className="flex flex-col items-start gap-2">
              {currentQuestion.options.map((option, optionIndex) => {
                const isSelected = selectedIndex === optionIndex;
                const selectedCorrect = isSelected && option.isCorrect;
                const selectedWrong = isSelected && !option.isCorrect;
                const isAnswered =
                  answeredWords.has(option.option.toLowerCase()) && !isSelected;

                return (
                  <div
                    key={`${option.option}-${optionIndex}`}
                    className={[
                      "flex w-full gap-2 transition-opacity duration-200",
                      isAnswered ? "opacity-45" : "",
                    ]
                      .filter(Boolean)
                      .join(" ")}
                  >
                    <Audio
                      asButton
                      src={
                        session
                          ? ttsAudioUrl(option.option, {
                              folder: dictionaryTtsFolder(option.option),
                              name: ttsAudioName(option.option),
                              kind: "word",
                            })
                          : ""
                      }
                      fallbackText={option.option}
                      speechLang="en-US"
                      ariaLabel={`Play ${option.option}`}
                      wrapperClassName="shrink-0 size-14!"
                    />
                    <Button
                      ariaLabel={`Choose ${option.option}`}
                      pressed={isSelected}
                      onClick={() => selectOption(optionIndex)}
                      className={[
                        "h-auto! flex-1! w-auto! min-w-0! justify-start! rounded-xl! p-[3px]! text-left! [&>span]:h-full! [&>span]:w-full! [&>span]:rounded-lg! [&>span]:px-4! [&>span]:py-3! [&>span>span]:w-full!",
                        selectedCorrect
                          ? "border-green-600! ring-2 ring-green-300"
                          : selectedWrong
                            ? "border-red-600! ring-2 ring-red-300"
                            : "hover:brightness-[1.03]",
                      ].join(" ")}
                    >
                      <span className="flex min-w-0 flex-1 items-center">
                        <span>{option.option}</span>
                      </span>
                    </Button>
                  </div>
                );
              })}
            </div>

            <span className="sr-only" aria-live="polite">
              {selectedIndex !== null
                ? isCorrect
                  ? "Correct!"
                  : "Try again."
                : ""}
            </span>
          </div>
        </div>
      )}
    </Surface>
  );
}
