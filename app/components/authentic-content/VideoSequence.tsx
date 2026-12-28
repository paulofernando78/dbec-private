import { useEffect, useMemo, useRef, useState } from "react";
import { Play, RotateCcw, SkipForward, SquareText, X } from "lucide-react";

import { Button } from "@/components/ui/Button";
import {
  StopsPlayer,
  type StopsPlayerState,
} from "@/components/ui/StopsPlayer";
import { Script, type ScriptProps } from "@/components/content/Script";
import { Radio } from "@/features/exercises/Radio";
import { recordExerciseAttempt } from "@/utils/student-report";
import { shuffleOptions as randomizeOptions } from "@/utils/shuffle";

import type { RichContent } from "@/helpers/content";
import { Surface } from "@/components/ui/Surface";

export type VideoSequenceVideo =
  | { videoId: string; src?: never; title?: string }
  | { src: string; videoId?: never; title?: string };

export type VideoSequenceOption = {
  option?: string;
  isCorrect?: boolean;
};

export type VideoSequenceQuestion = {
  /**
   * Segundo do vídeo onde a pergunta aparece (Edpuzzle style) e onde o vídeo
   * pausa. É também o fim do trecho do Repeat.
   */
  time: number;
  /** Início do trecho que ajuda a responder esta pergunta. */
  replayStart?: number;
  /**
   * Fim do trecho do Repeat, só quando termina em outro ponto. Por padrão é o
   * próprio `time`.
   */
  replayEnd?: number;
  question?: string | RichContent;
  options?: VideoSequenceOption[];
  imgSrc?: string;
  imgAlt?: string;
  /** Desliga a randomização só nesta pergunta. */
  shuffleOptions?: boolean;
};

type VideoSequenceProps = {
  video: VideoSequenceVideo;
  /** Perguntas em qualquer ordem; o componente ordena por tempo. */
  questions: readonly VideoSequenceQuestion[];
  instruction?: string;
  className?: string;
  onCompletionChange?: (complete: boolean) => void;
  /**
   * Embaralha a ordem das opções (padrão ligado). "All of the above" e
   * "None of the above" continuam sempre por último.
   */
  shuffleOptions?: boolean;
  /** Script do vídeo, aberto/fechado pelo botão nos controles do player. */
  script?: ScriptProps;
  /** Texto do botão que abre a atividade em tela cheia. */
  openLabel?: string;
  /** Já abre o player em tela cheia ao montar (ex.: Short Videos). */
  defaultOpen?: boolean;
};

const plainText = (question: VideoSequenceQuestion | undefined, index: number) => {
  if (typeof question?.question === "string") return question.question;

  return (
    question?.question
      ?.map((part) => (typeof part === "string" ? part : (part.part ?? "")))
      .join("") || `Question ${index + 1}`
  );
};

type VideoQuestionProps = {
  state: StopsPlayerState;
  question: VideoSequenceQuestion;
  index: number;
  total: number;
  isSolved: boolean;
  isSkipped: boolean;
  wrongOptions: number[];
  allSolved: boolean;
  allResolved: boolean;
  onCorrect: (optionIndex: number) => void;
  onWrongOption: (optionIndex: number) => void;
  onSkip: () => void;
};

/**
 * Pergunta embutida no vídeo: usa o `Radio` (mesmas regras, opções e
 * espaçamentos dos quizzes) no modo `embedded`, em que o vídeo continua
 * quando a resposta certa é escolhida.
 */
function VideoQuestion({
  state,
  question,
  index,
  total,
  isSolved,
  isSkipped,
  wrongOptions,
  allSolved,
  allResolved,
  onCorrect,
  onWrongOption,
  onSkip,
}: VideoQuestionProps) {
  // Se o aluno pular direto para uma pergunta pela barra/marcador, o player
  // começa a tocar; segura o vídeo até a pergunta ser respondida ou pulada.
  useEffect(() => {
    if (
      isSolved ||
      isSkipped ||
      !state.isPlaying ||
      state.isReplaying
    ) {
      return;
    }
    if (state.currentTime + 0.05 >= question.time) state.pause();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    isSolved,
    isSkipped,
    state.isPlaying,
    state.isReplaying,
    state.currentTime,
    question.time,
  ]);

  const atEnd =
    state.duration > 0 && state.currentTime >= state.duration - 0.5;
  const finished = allResolved && atEnd;

  const finishedMessage = allSolved
    ? "You answered all the questions."
    : "You finished the questions.";

  if (isSkipped) {
    return (
      <Surface>
        <p className="text-xs font-bold uppercase tracking-wide text-slate-500">
          Question {index + 1} of {total}
        </p>
        {state.isPlaying ? (
          <p className="mt-2 font-semibold">
            Skipped — the video is continuing.
          </p>
        ) : finished ? (
          <p className="mt-2 font-semibold text-green-700">
            {finishedMessage}
          </p>
        ) : (
          <>
            <p className="mt-2 font-semibold">This question was skipped.</p>
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <Button
                icon={<RotateCcw />}
                onClick={state.replay}
                disabled={!state.isReady || state.isReplaying}
              >
                Rewatch
              </Button>
              <Button
                icon={<Play />}
                onClick={state.play}
                disabled={!state.isReady}
              >
                Continue
              </Button>
            </div>
          </>
        )}
      </Surface>
    );
  }

  return (
    <Surface>
      <Radio
        embedded
        questionLabel={`Question ${index + 1} of ${total}`}
        exercise={{ questions: [question] }}
        shuffleOptions={false}
        initiallySolved={isSolved}
        initialWrongOptions={wrongOptions}
        onCorrect={onCorrect}
        onWrongOption={onWrongOption}
        unsolvedContent={
          <div className="flex flex-col items-start gap-2">
            {wrongOptions.length > 0 && (
              <span className="text-red-600">Try again.</span>
            )}
            <div className="flex flex-wrap items-center gap-2">
              <Button
                icon={<RotateCcw />}
                onClick={state.replay}
                disabled={!state.isReady || state.isReplaying}
              >
                Rewatch
              </Button>
              <Button
                icon={<SkipForward />}
                onClick={() => {
                  onSkip();
                  // Retoma do ponto da pergunta e cancela um Rewatch em curso.
                  state.goToStop(index);
                }}
                disabled={!state.isReady}
              >
                Skip
              </Button>
            </div>
          </div>
        }
        solvedContent={
          state.isPlaying ? (
            <span className="text-green-700">
              {state.isReplaying
                ? "Correct — rewatching the segment…"
                : "Correct — the video is continuing."}
            </span>
          ) : finished ? (
            <span className="text-green-700">{finishedMessage}</span>
          ) : (
            <div className="flex flex-wrap items-center gap-2">
              <Button
                icon={<RotateCcw />}
                onClick={state.replay}
                disabled={!state.isReady || state.isReplaying}
              >
                Rewatch
              </Button>
              <Button
                icon={<Play />}
                onClick={state.play}
                disabled={!state.isReady}
              >
                Continue
              </Button>
            </div>
          )
        }
      />
    </Surface>
  );
}

/**
 * Vídeo com paradas (Edpuzzle style): a cada pergunta o player pausa, mostra a
 * questão ao lado e só continua depois que o aluno acerta. Compõe o
 * `StopsPlayer` e usa o `Radio` no modo embutido para a pergunta.
 */
export function VideoSequence({
  video,
  questions,
  instruction,
  className = "",
  onCompletionChange,
  shuffleOptions = true,
  script,
  openLabel = "Play",
  defaultOpen = false,
}: VideoSequenceProps) {
  const [showScript, setShowScript] = useState(false);
  const [isFullScreen, setIsFullScreen] = useState(defaultOpen);

  // Esc sai da tela cheia, como nos jogos (Uno, Draw & Guess). Com o player
  // aberto a página fica travada: só o player rola, nunca a janela principal.
  useEffect(() => {
    if (!isFullScreen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsFullScreen(false);
    };

    const { body, documentElement } = document;
    const previousBodyOverflow = body.style.overflow;
    const previousRootOverflow = documentElement.style.overflow;
    body.style.overflow = "hidden";
    documentElement.style.overflow = "hidden";

    document.addEventListener("keydown", onKeyDown);

    return () => {
      body.style.overflow = previousBodyOverflow;
      documentElement.style.overflow = previousRootOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [isFullScreen]);
  // A ordem é sorteada uma vez por montagem; responder não reembaralha, e um
  // render do pai com as mesmas perguntas mantém a ordem sorteada.
  const questionsSignature = JSON.stringify(questions);
  const orderedQuestions = useMemo(
    () => {
      const sorted = [...questions].sort((a, b) => a.time - b.time);

      if (!shuffleOptions) return sorted;

      return sorted.map((question) => {
        const options = question.options;

        if (
          question.shuffleOptions === false ||
          !options ||
          options.length < 2
        ) {
          return question;
        }

        return { ...question, options: randomizeOptions(options) };
      });
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [questionsSignature, shuffleOptions],
  );
  const questionsKey = orderedQuestions.map((question) => question.time).join("|");

  const [solved, setSolved] = useState<Set<number>>(() => new Set());
  const [skipped, setSkipped] = useState<Set<number>>(() => new Set());
  const [wrong, setWrong] = useState<Record<number, number[]>>({});
  const [firstAnswers, setFirstAnswers] = useState<Record<number, number>>({});
  const recordedRef = useRef(false);

  useEffect(() => {
    setSolved(new Set());
    setSkipped(new Set());
    setWrong({});
    setFirstAnswers({});
    recordedRef.current = false;
    onCompletionChange?.(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [questionsKey]);

  const allSolved =
    orderedQuestions.length > 0 && solved.size === orderedQuestions.length;
  const allResolved =
    orderedQuestions.length > 0 &&
    orderedQuestions.every(
      (_, index) => solved.has(index) || skipped.has(index),
    );

  useEffect(() => {
    if (!allResolved || recordedRef.current) return;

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
  }, [allResolved]);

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
    replayStart: question.replayStart,
    // O trecho do Repeat termina onde o vídeo pausa, salvo quando o dado
    // aponta outro fim.
    replayEnd: question.replayEnd ?? question.time,
    label: `Question ${index + 1}`,
  }));

  const recordFirstAnswer = (index: number, optionIndex: number) => {
    setFirstAnswers((previous) =>
      previous[index] === undefined
        ? { ...previous, [index]: optionIndex }
        : previous,
    );
  };

  const renderCompanion = (state: StopsPlayerState) => {
    if (state.activeIndex < 0) {
      return (
        <Surface>
          <p className="text-xs font-bold uppercase tracking-wide text-slate-500">
            Video questions
          </p>
          <p className="mt-2 font-semibold">
            {orderedQuestions.length === 0
              ? "This video has no questions yet."
              : state.isPlaying
                ? "Watching… the video will pause at the first question."
                : "Press Start. The video pauses at each question."}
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
        </Surface>
      );
    }

    const index = state.activeIndex;
    const question = orderedQuestions[index];
    if (!question) return null;

    return (
      <VideoQuestion
        key={index}
        state={state}
        question={question}
        index={index}
        total={orderedQuestions.length}
        isSolved={solved.has(index)}
        isSkipped={skipped.has(index)}
        wrongOptions={wrong[index] ?? []}
        allSolved={allSolved}
        allResolved={allResolved}
        onCorrect={(optionIndex) => {
          recordFirstAnswer(index, optionIndex);
          setSolved((previous) => new Set(previous).add(index));
        }}
        onWrongOption={(optionIndex) => {
          recordFirstAnswer(index, optionIndex);
          setWrong((previous) => ({
            ...previous,
            [index]: [...(previous[index] ?? []), optionIndex],
          }));
        }}
        onSkip={() => {
          setSkipped((previous) => new Set(previous).add(index));
        }}
      />
    );
  };

  // Fora do modal só aparece o botão: o player (e o vídeo) só monta ao abrir.
  if (!isFullScreen) {
    return (
      <div className={className}>
        {instruction && <p className="mb-4 font-bold">{instruction}</p>}
        <Button icon={<Play />} onClick={() => setIsFullScreen(true)}>
          {openLabel}
        </Button>
      </div>
    );
  }

  return (
    <div
      className="fixed inset-0 z-100 flex items-center justify-center p-4 text-(--text-color)"
      role="dialog"
      aria-modal="true"
      aria-label={instruction ?? "Video activity"}
    >
      <button
        type="button"
        aria-label="Close video"
        className="absolute inset-0 cursor-default bg-black/40"
        onClick={() => setIsFullScreen(false)}
      />
      {/* Altura fixa (limitada pela janela) para o modal não crescer nem
          deslocar o vídeo quando a pergunta ou as alternativas são longas.
          O que passar da altura disponível rola dentro do painel. */}
      <div className="relative z-10 flex h-[min(90dvh,40rem)] w-full max-w-6xl flex-col gap-4 overflow-hidden overscroll-contain rounded-xl bg-(--white) p-4 shadow-xl">
        <div className="flex shrink-0 justify-end">
          <Button
            icon={<X />}
            ariaLabel="Close video"
            onClick={() => setIsFullScreen(false)}
            className="size-11! p-1!"
          />
        </div>

        {/* Em duas colunas o painel preenche o modal e o vídeo encolhe para o
            script caber sem rolagem; em telas estreitas é o painel que rola. */}
        <Surface className="flex min-h-0 flex-1 flex-col overflow-y-auto">
          <StopsPlayer
            media={media}
            className="lg:min-h-0 lg:flex-1"
            stops={stops}
            pauseOnStop
            placement="right"
            stopLabel="question"
            // Sem play/pause no player: o vídeo começa pelo botão Start e
            // retoma pelo Continue da pergunta. Sem o Repeat também: o
            // Rewatch da pergunta repete o trecho.
            showPlayPause={false}
            showReplay={false}
            stackControlsOnMobile
            renderCompanion={renderCompanion}
            // O script fica na coluna do vídeo, abaixo dos controles, para
            // não passar por cima das opções da pergunta à direita.
            afterControls={
              script ? (
                <div className="mt-3 shrink-0">
                  <Script
                    {...script}
                    hideButton
                    open={showScript}
                    // A caixa nunca cresce além da janela: o texto rola dentro.
                    scrollAreaClassName="max-h-[min(24rem,40dvh)]"
                  />
                </div>
              ) : null
            }
            extraControls={
              script ? (
                <Button
                  ariaLabel={showScript ? "Hide script" : "Show script"}
                  icon={<SquareText />}
                  pressed={showScript}
                  onClick={() => setShowScript((open) => !open)}
                />
              ) : null
            }
          />
        </Surface>
      </div>
    </div>
  );
}
