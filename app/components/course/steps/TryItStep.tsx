import { useEffect, useMemo, useRef, useState } from "react";
import { Check, Eye, RotateCcw } from "lucide-react";

import { Button } from "@/components/ui/Button";
import {
  PracticeActivities,
  practicePageHeading,
  type PracticeActivity,
  type PracticeLevel,
} from "@/components/content/PracticeActivities";
import type { TryItData, TryItTask } from "@/data/learn/course/lesson-step-types";
import { ErrorCorrection } from "@/features/exercises/ErrorCorrection";
import { FillInTheBlanks } from "@/features/exercises/FillInTheBlanks";
import { SentenceTransformation } from "@/features/exercises/SentenceTransformation";
import { recordExerciseAttempt } from "@/utils/student-report";
import { Surface } from "@/components/ui/Surface";

type Token = { id: string; word: string };
type ContainerName = "bank" | "answer";

function WordContainer({
  id,
  tokens,
  placeholder,
  onTokenClick,
  onDragBegin,
  onDragFinish,
  onDropToken,
}: {
  id: ContainerName;
  tokens: Token[];
  placeholder?: string;
  onTokenClick: (token: Token) => void;
  onDragBegin: () => void;
  onDragFinish: () => void;
  onDropToken: (tokenId: string, target: ContainerName, index: number) => void;
}) {
  const [isOver, setIsOver] = useState(false);

  const getInsertionIndex = (event: React.DragEvent<HTMLDivElement>) => {
    const target = (event.target as HTMLElement).closest<HTMLElement>("[data-token-id]");
    if (!target || !event.currentTarget.contains(target)) return tokens.length;

    const rect = target.getBoundingClientRect();
    const isAfter = event.clientX > rect.left + rect.width / 2;
    const index = tokens.findIndex((token) => token.id === target.dataset.tokenId);
    return index < 0 ? tokens.length : index + Number(isAfter);
  };

  return (
    <div
      data-drop-container={id}
      onDragOver={(event) => {
        event.preventDefault();
        event.dataTransfer.dropEffect = "move";
        setIsOver(true);
      }}
      onDragLeave={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
          setIsOver(false);
        }
      }}
      onDrop={(event) => {
        event.preventDefault();
        setIsOver(false);
        const tokenId = event.dataTransfer.getData("text/plain");
        if (tokenId) onDropToken(tokenId, id, getInsertionIndex(event));
      }}
      className={`flex min-h-17 flex-wrap items-center gap-2 rounded-xl border border-dashed p-3 transition-colors ${
        id === "answer" ? "bg-white" : "border-transparent"
      } ${isOver ? "border-sky-500 bg-sky-50" : "border-gray-300"}`}
    >
      {tokens.length === 0 && placeholder ? (
        <span className="pointer-events-none text-slate-500">{placeholder}</span>
      ) : null}
      {tokens.map((token) => (
        <button
          key={token.id}
          type="button"
          draggable
          data-token-id={token.id}
          onDragStart={(event) => {
            onDragBegin();
            event.dataTransfer.effectAllowed = "move";
            event.dataTransfer.setData("text/plain", token.id);
            event.dataTransfer.setData("application/x-try-it-source", id);
          }}
          onDragEnd={onDragFinish}
          onClick={() => onTokenClick(token)}
          className="cursor-grab touch-manipulation rounded-lg border border-gray-300 bg-(--white) px-3 py-2 select-none active:cursor-grabbing"
        >
          {token.word}
        </button>
      ))}
    </div>
  );
}

export function SentenceBuilder({
  words,
  correctAnswer,
  number,
  prompt,
  onCompletionChange,
}: {
  words: readonly string[];
  correctAnswer: readonly string[];
  number: number;
  prompt?: string;
  onCompletionChange?: (complete: boolean) => void;
}) {
  const initialTokens = useMemo(
    () => words.map((word, index) => ({ id: `${number}-${index}`, word })),
    [number, words],
  );
  const [bank, setBank] = useState<Token[]>(initialTokens);
  const [answer, setAnswer] = useState<Token[]>([]);
  const [result, setResult] = useState<"correct" | "incorrect" | null>(null);
  const suppressClickRef = useRef(false);

  const moveToken = (
    tokenId: string,
    to: ContainerName,
    targetIndex: number,
  ) => {
    const from: ContainerName = bank.some((token) => token.id === tokenId)
      ? "bank"
      : "answer";
    const source = from === "bank" ? bank : answer;
    const token = source.find((item) => item.id === tokenId);
    if (!token) return;

    const destination = to === "bank" ? bank : answer;
    const fromIndex = source.findIndex((item) => item.id === tokenId);
    const boundedIndex = Math.max(0, Math.min(targetIndex, destination.length));

    if (from === to) {
      const adjustedIndex = fromIndex < boundedIndex ? boundedIndex - 1 : boundedIndex;
      if (adjustedIndex === fromIndex) return;
      const reordered = [...source];
      reordered.splice(fromIndex, 1);
      reordered.splice(adjustedIndex, 0, token);
      (to === "bank" ? setBank : setAnswer)(reordered);
    } else {
      (from === "bank" ? setBank : setAnswer)((items) =>
        items.filter((item) => item.id !== tokenId),
      );
      (to === "bank" ? setBank : setAnswer)((items) => {
        const next = [...items];
        next.splice(Math.min(boundedIndex, next.length), 0, token);
        return next;
      });
    }
    setResult(null);
    onCompletionChange?.(false);
  };

  const handleTokenClick = (token: Token, from: ContainerName, to: ContainerName) => {
    if (suppressClickRef.current) {
      suppressClickRef.current = false;
      return;
    }
    const currentIndex = (to === "answer" ? answer : bank).length;
    moveToken(token.id, to, currentIndex);
    void from;
  };

  const handleDragBegin = () => {
    suppressClickRef.current = true;
  };

  const handleDragFinish = () => {
    window.setTimeout(() => {
      suppressClickRef.current = false;
    }, 100);
  };

  const showAnswer = () => {
    const unused = [...initialTokens];
    const ordered = correctAnswer.map((word) => {
      const index = unused.findIndex((token) => token.word === word);
      return unused.splice(index, 1)[0];
    });
    setAnswer(ordered);
    setBank(unused);
    setResult(null);
  };

  const reset = () => {
    setBank(initialTokens);
    setAnswer([]);
    setResult(null);
    onCompletionChange?.(false);
  };

  const check = () => {
    const isCorrect =
      answer.length === correctAnswer.length &&
      answer.every((token, index) => token.word === correctAnswer[index]);
    setResult(isCorrect ? "correct" : "incorrect");
    onCompletionChange?.(isCorrect);
    recordExerciseAttempt(`Try it · Sentence ${number}`, [{
      question: prompt || `Sentence ${number}`,
      response: answer.map((token) => token.word).join(" ") || "No answer",
      correctAnswer: correctAnswer.join(" "),
      correct: isCorrect,
    }]);
  };

  return (
    <article className="rounded-xl bg-(--white) p-4">
      {prompt && <p className="mb-3 font-semibold">{prompt}</p>}
      <div className="mb-3 flex items-start gap-2">
        <b className="pt-3">{number}.</b>
        <div className="min-w-0 flex-1">
          <WordContainer
            id="bank"
            tokens={bank}
            onTokenClick={(token) => handleTokenClick(token, "bank", "answer")}
            onDragBegin={handleDragBegin}
            onDragFinish={handleDragFinish}
            onDropToken={(tokenId, target, index) => moveToken(tokenId, target, index)}
          />
        </div>
      </div>
      <WordContainer
        id="answer"
        tokens={answer}
        onTokenClick={(token) => handleTokenClick(token, "answer", "bank")}
        onDragBegin={handleDragBegin}
        onDragFinish={handleDragFinish}
        onDropToken={(tokenId, target, index) => moveToken(tokenId, target, index)}
      />

      <p
        className={`mt-2 min-h-6 text-sm font-semibold ${
          result === "correct" ? "text-green-700" : "text-red-600"
        }`}
        aria-live="polite"
      >
        {result === "correct" ? "Correct!" : result === "incorrect" ? "Try again." : ""}
      </p>

      <div className="mt-1 flex gap-3">
        <Button ariaLabel="Check answer" icon={<Check />} onClick={check} />
        <Button ariaLabel="Reset answer" icon={<RotateCcw />} onClick={reset} />
        <Button ariaLabel="Show answer" icon={<Eye />} onClick={showAnswer} />
      </div>
    </article>
  );
}

export function TryItStep({
  data,
  practiceBlock = "lower",
  onCompletionChange,
}: {
  data: TryItData;
  practiceBlock?: PracticeLevel;
  onCompletionChange?: (complete: boolean) => void;
}) {
  const [completed, setCompleted] = useState<Record<string, boolean>>({});
  const reportedRef = useRef(false);

  // Uma chave por exercício: `${taskIndex}-${itemIndex}` ou `${taskIndex}`.
  const expectedKeys = useMemo(() => {
    if (!("tasks" in data)) {
      return practiceBlock === "higher"
        ? data.items.map((_, index) => `${index}`)
        : [];
    }

    return data.tasks.flatMap((task, taskIndex) => {
      const taskBlock = task.exercise === "gap-fill" ? "lower" : "higher";
      if (taskBlock !== practiceBlock) return [];

      return task.exercise === "unscramble"
        ? task.items.map((_, itemIndex) => `${taskIndex}-${itemIndex}`)
        : [`${taskIndex}`];
    });
  }, [data, practiceBlock]);

  // Uma página sem exercícios (ex.: Practice One no Try It antigo) conta como feita.
  const allComplete = expectedKeys.every((key) => completed[key]);

  useEffect(() => {
    if (!allComplete || reportedRef.current) return;
    reportedRef.current = true;
    onCompletionChange?.(true);
  }, [allComplete, onCompletionChange]);

  const mark = (key: string, complete: boolean) =>
    setCompleted((current) =>
      current[key] === complete ? current : { ...current, [key]: complete },
    );

  const renderTask = (
    task: TryItTask,
    taskIndex: number,
  ): PracticeActivity => {
    if (task.exercise === "gap-fill") {
      return {
        id: `try-it-gap-fill-${taskIndex}`,
        title: "Fill in the Blanks",
        content: (
          <FillInTheBlanks
            showWordBank={task.showWordBank ?? false}
            showTitle={false}
            onCompletionChange={(complete) => mark(`${taskIndex}`, complete)}
            exercise={{
              blocks: task.blocks,
              ...(task.description
                ? { description: task.description }
                : {}),
            }}
          />
        ),
      };
    }

    if (task.exercise === "transform") {
      return {
        id: `try-it-transform-${taskIndex}`,
        title: "Rewrite the Sentences",
        content: (
          <SentenceTransformation
            instruction="Rewrite each sentence using the cue."
            items={task.items}
            onCompletionChange={(complete) => mark(`${taskIndex}`, complete)}
          />
        ),
      };
    }

    if (task.exercise === "correct") {
      return {
        id: `try-it-correct-${taskIndex}`,
        title: "Correct the Errors",
        content: (
          <ErrorCorrection
            instruction="Find and correct the error."
            items={task.items}
            onCompletionChange={(complete) => mark(`${taskIndex}`, complete)}
          />
        ),
      };
    }

    return {
      id: `try-it-unscramble-${taskIndex}`,
      title: "Build the Sentences",
      content: (
        <>
          <p className="font-bold">
            Now rebuild each sentence without support.
          </p>
          <div className="grid gap-6">
            {task.items.map((item, index) => (
              <SentenceBuilder
                key={index}
                number={index + 1}
                words={item.words}
                correctAnswer={item.answer}
                onCompletionChange={(complete) =>
                  mark(`${taskIndex}-${index}`, complete)
                }
              />
            ))}
          </div>
        </>
      ),
    };
  };

  const lower: PracticeActivity[] = [];
  const higher: PracticeActivity[] = [];

  if ("tasks" in data) {
    data.tasks.forEach((task, taskIndex) => {
      const activity = renderTask(task, taskIndex);
      if (task.exercise === "gap-fill") {
        lower.push(activity);
      } else {
        higher.push(activity);
      }
    });
  } else {
    higher.push({
      id: "try-it-unscramble",
      title: "Build the Sentences",
      content: (
        <div className="grid gap-6">
          {data.items.map((item, index) => (
            <SentenceBuilder
              key={index}
              number={index + 1}
              words={item.words}
              correctAnswer={item.answer}
              onCompletionChange={(complete) =>
                mark(`${index}`, complete)
              }
            />
          ))}
        </div>
      ),
    });
  }

  return (
    <div className="grid gap-4">
      <Surface className="rounded-2xl!">
        <h3 className="text-lg font-bold">{data.instruction}</h3>
      </Surface>
      <PracticeActivities
        id={`try-it-${practiceBlock}`}
        heading={practicePageHeading(practiceBlock)}
        activities={practiceBlock === "lower" ? lower : higher}
      />
    </div>
  );
}
