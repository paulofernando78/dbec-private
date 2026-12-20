import { useEffect, useRef, useState } from "react";

import { Radio } from "@/features/exercises/Radio";
import type { ConceptCheckData } from "@/data/learn/course/lesson-step-types";
import { Surface } from "@/components/ui/Surface";

export function ConceptCheckStep({
  data,
  onCompletionChange,
}: {
  data: ConceptCheckData;
  onCompletionChange?: (complete: boolean) => void;
}) {
  const [completed, setCompleted] = useState<Record<number, boolean>>({});
  const reportedRef = useRef(false);
  const allComplete =
    data.questions.length > 0 &&
    data.questions.every((_, index) => completed[index]);

  useEffect(() => {
    if (!allComplete || reportedRef.current) return;
    reportedRef.current = true;
    onCompletionChange?.(true);
  }, [allComplete, onCompletionChange]);

  return (
    <Surface className="rounded-2xl!">
      <h3 className="mb-4 text-lg font-bold">{data.instruction}</h3>
      <div className="grid gap-4">
        {data.questions.map(({ context, question, options, answer }, index) => (
          <section
            key={`${question}-${index}`}
            className="rounded-xl bg-(--white) p-4"
          >
            {context ? (
              <p className="mb-3 text-lg font-black">“{context}”</p>
            ) : null}
            <Radio
              score={false}
              onCompletionChange={(complete) =>
                setCompleted((current) =>
                  current[index] === complete
                    ? current
                    : { ...current, [index]: complete },
                )
              }
              exercise={{
                questions: [
                  {
                    question,
                    options: options.map((option) => ({
                      option,
                      isCorrect: option === answer,
                    })),
                  },
                ],
              }}
            />
          </section>
        ))}
      </div>
    </Surface>
  );
}
