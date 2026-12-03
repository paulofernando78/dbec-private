import { useEffect, useMemo, useRef, useState } from "react";
import { Check, Play, X } from "lucide-react";

import { Button } from "@/components/ui/Button";
import { Image } from "@/components/ui/Image";
import { Text } from "@/components/content/Text";
import {
  StopsPlayer,
  type StopsPlayerState,
} from "@/components/ui/StopsPlayer";
import { recordExerciseAttempt } from "@/utils/student-report";

import type { RichContent } from "@/helpers/content";

const LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

export type VideoSequenceVideo =
  | { videoId: string; src?: never; title?: string }
  | { src: string; videoId?: never; title?: string };

export type VideoSequenceOption = {
  option?: string;
  isCorrect?: boolean;
};

export type VideoSequenceQuestion = {
  /** Segundo do vídeo onde a pergunta aparece (Edpuzzle style). */
  time: number;
  question?: string | RichContent;
  options?: VideoSequenceOption[];
  imgSrc?: string;
  imgAlt?: string;
};

type VideoSequenceProps = {
  video: VideoSequenceVideo;
  /** Perguntas em qualquer ordem; o componente ordena por tempo. */
  questions: readonly VideoSequenceQuestion[];
  instruction?: string;
  className?: string;
  onCompletionChange?: (complete: boolean) => void;
};

const plainText = (question: VideoSequenceQuestion | undefined, index: number) => {
  if (typeof question?.question === "string") return question.question;

  return (
    question?.question
      ?.map((part) => (typeof part === "string" ? part : (part.part ?? "")))
      .join("") || `Question ${index + 1}`
  );
};

const hasCorrectOption = (question: VideoSequenceQuestion) =>
  Boolean(question.options?.some((option) => option.isCorrect));

const optionClasses = ({
  isCorrectChoice,
  isWrongChoice,
  isMuted,
}: {
  isCorrectChoice: boolean;
  isWrongChoice: boolean;
  isMuted: boolean;
}) =>
  [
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
    .join(" ");

type SequenceQuestionProps = {
  state: StopsPlayerState;
  index: number;
  total: number;
  question: VideoSequenceQuestion;
  isSolved: boolean;
  wrongOptions: number[];
  allSolved: boolean;
  onSelect: (optionIndex: number) => void;
};

function SequenceQuestion({
  state,
  index,
  total,
  question,
  isSolved,
  wrongOptions,
  allSolved,
  onSelect,
}: SequenceQuestionProps) {
  // Se o aluno pular direto para uma pergunta pela barra/marcador, o player
  // começa a tocar; segura o vídeo até a pergunta ser respondida.
  useEffect(() => {
    if (isSolved || !state.isPlaying) return;
    if (state.currentTime + 0.05 >= question.time) state.pause();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isSolved, state.isPlaying, state.currentTime, question.time]);

  const options = question.options ?? [];
  const atEnd =
    state.duration > 0 && state.currentTime >= state.duration - 0.5;

  return (
    <div className="rounded-xl bg-(--surface) p-4">
      <p className="text-xs font-bold uppercase tracking-wide text-slate-500">
        Question {index + 1} of {total}
      </p>
      <div className="mt-2 text-lg font-semibold leading-snug">
        {Array.isArray(question.question) ? (
          <Text as="span" value={question.question} />
        ) : (
          <span>{question.question}</span>
        )}
      </div>

      {question.imgSrc && (
        <div className="mt-3">
          <Image
            src={question.imgSrc}
            alt={question.imgAlt ?? ""}
            width={200}
            height={200}
          />
        </div>
      )}

      <div className="mt-4 grid gap-2">
        {options.map((option, optionIndex) => {
          const isCorrectChoice = isSolved && Boolean(option.isCorrect);
          const isWrongChoice = wrongOptions.includes(optionIndex);
          const isMuted = isSolved && !isCorrectChoice && !isWrongChoice;

          return (
            <Button
              key={optionIndex}
              variant="list"
              ariaLabel={`Choose ${option.option ?? LETTERS[optionIndex]}`}
              ariaDisabled={isSolved}
              pressed={isCorrectChoice}
              onClick={() => onSelect(optionIndex)}
              className={optionClasses({
                isCorrectChoice,
                isWrongChoice,
                isMuted,
              })}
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

      <div className="mt-3 min-h-6 text-sm font-semibold" aria-live="polite">
        {isSolved ? (
          state.isPlaying ? (
            <span className="text-green-700">
              Correct — the video is continuing.
            </span>
          ) : allSolved && atEnd ? (
            <span className="text-green-700">
              You answered all the questions.
            </span>
          ) : (
            <Button icon={<Play />} onClick={state.play}>
              Continue
            </Button>
          )
        ) : wrongOptions.length > 0 ? (
          <span className="text-red-600">Try again.</span>
        ) : null}
      </div>
    </div>
  );
}

/**
 * Vídeo com paradas (Edpuzzle style): a cada pergunta o player pausa, mostra a
 * questão ao lado e só continua depois que o aluno acerta. Compõe o
 * `StopsPlayer`; as questões são um `stop` cada, ordenadas por tempo.
 */
export function VideoSequence({
  video,
  questions,
  instruction,
  className = "",
  onCompletionChange,
}: VideoSequenceProps) {
  const orderedQuestions = useMemo(
    () => [...questions].sort((a, b) => a.time - b.time),
    [questions],
  );
  const questionsKey = orderedQuestions.map((question) => question.time).join("|");

  const [solved, setSolved] = useState<Set<number>>(() => new Set());
  const [wrong, setWrong] = useState<Record<number, number[]>>({});
  const [firstAnswers, setFirstAnswers] = useState<Record<number, number>>({});
  const recordedRef = useRef(false);

  useEffect(() => {
    setSolved(new Set());
    setWrong({});
    setFirstAnswers({});
    recordedRef.current = false;
    onCompletionChange?.(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [questionsKey]);

  const allSolved =
    orderedQuestions.length > 0 && solved.size === orderedQuestions.length;

  useEffect(() => {
    if (!allSolved || recordedRef.current) return;

    recordedRef.current = true;
    recordExerciseAttempt(
      instruction || "Video questions",
      orderedQuestions.map((question, index) => {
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
    onCompletionChange?.(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [allSolved]);

  const media =
    video.videoId != null
      ? {
          kind: "youtube" as const,
          url: `https://www.youtube.com/watch?v=${video.videoId}`,
          title: video.title,
        }
      : { kind: "video" as const, src: video.src, title: video.title };

  const stops = orderedQuestions.map((question, index) => ({
    time: question.time,
    label: `Question ${index + 1}`,
  }));

  const selectOption = (
    index: number,
    optionIndex: number,
    play: StopsPlayerState["play"],
  ) => {
    if (solved.has(index)) return;
    if ((wrong[index] ?? []).includes(optionIndex)) return;

    const question = orderedQuestions[index];
    const selectedOption = question?.options?.[optionIndex];
    const isCorrect = hasCorrectOption(question)
      ? Boolean(selectedOption?.isCorrect)
      : true;

    setFirstAnswers((previous) =>
      previous[index] === undefined
        ? { ...previous, [index]: optionIndex }
        : previous,
    );

    if (isCorrect) {
      setSolved((previous) => new Set(previous).add(index));
      // Retoma o vídeo assim que a resposta certa é escolhida.
      play();
      return;
    }

    setWrong((previous) => ({
      ...previous,
      [index]: [...(previous[index] ?? []), optionIndex],
    }));
  };

  const renderCompanion = (state: StopsPlayerState) => {
    if (state.activeIndex < 0) {
      return (
        <div className="rounded-xl bg-(--surface) p-4">
          <p className="text-xs font-bold uppercase tracking-wide text-slate-500">
            Video questions
          </p>
          <p className="mt-2 font-semibold">
            {orderedQuestions.length === 0
              ? "This video has no questions yet."
              : state.isPlaying
                ? "Watching… the video will pause at the first question."
                : "Press play. The video pauses at each question."}
          </p>
          {orderedQuestions.length > 0 && !state.isPlaying && (
            <div className="mt-3">
              <Button
                icon={<Play />}
                onClick={state.play}
                disabled={!state.isReady}
              >
                Start
              </Button>
            </div>
          )}
        </div>
      );
    }

    const index = state.activeIndex;
    const question = orderedQuestions[index];
    if (!question) return null;

    return (
      <SequenceQuestion
        key={index}
        state={state}
        index={index}
        total={orderedQuestions.length}
        question={question}
        isSolved={solved.has(index)}
        wrongOptions={wrong[index] ?? []}
        allSolved={allSolved}
        onSelect={(optionIndex) => selectOption(index, optionIndex, state.play)}
      />
    );
  };

  return (
    <div className={className}>
      {instruction && <p className="mb-4 font-bold">{instruction}</p>}
      <StopsPlayer
        media={media}
        stops={stops}
        pauseOnStop
        placement="right"
        stopLabel="question"
        renderCompanion={renderCompanion}
      />
    </div>
  );
}
