import { useEffect, useRef, useState } from "react";

import { GrammarExercises } from "./GrammarExercises";
import { completeGrammarTopic } from "@/utils/grammar-progress";

/**
 * Bloco de exercícios de um tópico, com a mesma regra de conclusão do Review:
 * marca o tópico quando todos os exercícios estão corretos e o aluno chega ao fim.
 * Renderizado na página do tópico e em cada página de seção.
 */
export function GrammarTopicExercises({ topicId }: { topicId: string }) {
  const [exercisesComplete, setExercisesComplete] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setExercisesComplete(false);
  }, [topicId]);

  useEffect(() => {
    const end = endRef.current;
    if (!exercisesComplete || !end) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          observer.disconnect();
          completeGrammarTopic(topicId);
        }
      },
      { threshold: 1 },
    );
    observer.observe(end);
    return () => observer.disconnect();
  }, [exercisesComplete, topicId]);

  return (
    <>
      <GrammarExercises
        topicId={topicId}
        onCompletionChange={setExercisesComplete}
      />
      <div ref={endRef} className="h-px" aria-hidden="true" />
    </>
  );
}
