import { useEffect, useState } from "react";

import { SentenceBuilder } from "@/components/course/steps/TryItStep";
import { Card } from "@/components/ui/Card";
import { grammarExercisesByTopicId, type GrammarExercise } from "@/data/language/grammar/exercises";
import { ErrorCorrection } from "@/features/exercises/ErrorCorrection";
import { FillInTheBlanks } from "@/features/exercises/FillInTheBlanks";
import { Matching } from "@/features/exercises/Matching";
import { Radio } from "@/features/exercises/Radio";
import { SentenceTransformation } from "@/features/exercises/SentenceTransformation";

function ExerciseRenderer({
  exercise,
  onExerciseCompletionChange,
}: {
  exercise: GrammarExercise;
  onExerciseCompletionChange: (key: string, complete: boolean) => void;
}) {
  switch (exercise.type) {
    case "word-order":
      return (
        <div className="grid gap-4">
          <p>{exercise.instruction}</p>
          {exercise.items.map((item, index) => (
            <SentenceBuilder
              key={item.prompt}
              number={index + 1}
              prompt={item.prompt}
              words={item.words}
              correctAnswer={item.answer}
              onCompletionChange={(complete) =>
                onExerciseCompletionChange(`${exercise.id}-${index}`, complete)
              }
            />
          ))}
        </div>
      );

    case "radio":
      return (
        <Radio
          instruction={exercise.instruction}
          exercise={{
            questions: exercise.questions.map((question) => ({
              question: question.question,
              options: question.options.map((option) => ({ ...option })),
            })),
          }}
          questionClassName="rounded-xl bg-(--background) p-4"
          onCompletionChange={(complete) =>
            onExerciseCompletionChange(exercise.id, complete)
          }
        />
      );

    case "fill":
      return (
        <FillInTheBlanks
          instruction={exercise.instruction}
          showWordBank={exercise.showWordBank}
          exercise={{
            blocks: exercise.blocks.map((block) => ({
              block: block.block.map((item) => ({
                ...item,
                blank:
                  typeof item.blank === "string"
                    ? item.blank
                    : item.blank
                      ? Array.from(item.blank)
                      : undefined,
              })),
            })),
          }}
          onCompletionChange={(complete) =>
            onExerciseCompletionChange(exercise.id, complete)
          }
        />
      );

    case "error-correction":
      return (
        <ErrorCorrection
          instruction={exercise.instruction}
          items={exercise.items}
          onCompletionChange={(complete) =>
            onExerciseCompletionChange(exercise.id, complete)
          }
        />
      );

    case "sentence-transformation":
      return (
        <SentenceTransformation
          instruction={exercise.instruction}
          items={exercise.items}
          onCompletionChange={(complete) =>
            onExerciseCompletionChange(exercise.id, complete)
          }
        />
      );

    case "matching":
      return (
        <Matching
          instruction={exercise.instruction}
          pairs={exercise.pairs}
          onCompletionChange={(complete) =>
            onExerciseCompletionChange(exercise.id, complete)
          }
        />
      );
  }
}

export function GrammarExercises({
  topicId,
  onCompletionChange,
}: {
  topicId: string;
  onCompletionChange?: (complete: boolean) => void;
}) {
  const exercises =
    grammarExercisesByTopicId[
      topicId as keyof typeof grammarExercisesByTopicId
    ];
  const [results, setResults] = useState<Record<string, boolean>>({});

  useEffect(() => {
    setResults({});
  }, [topicId]);

  const expected = (exercises ?? []).flatMap((exercise) =>
    exercise.type === "word-order"
      ? exercise.items.map((_, index) => `${exercise.id}-${index}`)
      : [exercise.id],
  );
  const allCorrect =
    expected.length > 0 && expected.every((key) => results[key]);

  useEffect(() => {
    onCompletionChange?.(allCorrect);
  }, [allCorrect, onCompletionChange]);

  if (!exercises?.length) return null;

  const updateResult = (key: string, complete: boolean) => {
    setResults((current) => ({ ...current, [key]: complete }));
  };

  return (
    <Card title="Exercícios" className="mt-4">
      <div className="grid gap-6">
        {exercises.map((exercise) => (
          <section key={exercise.id}>
            <h2 className="mb-3 text-xl font-black">{exercise.title}</h2>
            <ExerciseRenderer
              exercise={exercise}
              onExerciseCompletionChange={updateResult}
            />
          </section>
        ))}
      </div>
    </Card>
  );
}
