import { PageHeader } from "@/components/content/PageHeader";
import { TableOfContents } from "@/components/content/TableOfContents";
import { Card } from "@/components/ui/Card";
import { grammarTopicsById, type GrammarTopicId } from "@/data/language/grammar";
import { findGrammarSection } from "@/data/language/grammar/sections";
import { GrammarExercises, GrammarTopic } from "@/features/Grammar";
import { completeGrammarTopic } from "@/utils/grammar-progress";
import { useEffect, useRef, useState } from "react";
import { Navigate, useParams } from "react-router";

export default function Grammar() {
  const { topic: topicId } = useParams();
  const [exercisesComplete, setExercisesComplete] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setExercisesComplete(false);
  }, [topicId]);

  // Como no Review do course: só conclui quando os exercícios estão 100%
  // corretos e o aluno chega ao fim da lição.
  useEffect(() => {
    const end = endRef.current;
    if (!topicId || !exercisesComplete || !end) return;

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

  if (!topicId) {
    return <Navigate to="/grammar/collections/verb-tenses" replace />;
  }

  const topic = grammarTopicsById[topicId as GrammarTopicId];

  if (!topic) {
    return <Navigate to="/grammar/collections/verb-tenses" replace />;
  }

  const section = findGrammarSection(topic.id);
  const sectionTitle = section?.title ?? "Grammar";

  const showContents = topic.id === "prefixes-suffixes";
  const content = (
    <>
      <p lang="pt-BR" className="mb-4 text-slate-500">{topic.description}</p>
      <GrammarTopic topic={topic} sectionAnchors={showContents} />
    </>
  );

  return (
    <div>
      <PageHeader
        eyebrow={`Language • ${sectionTitle}`}
        title={topic.title}
        subtitle={"englishTitle" in topic ? topic.englishTitle : undefined}
        trail={
          section
            ? [
                {
                  label: section.title,
                  to: `/grammar/collections/${section.slug}`,
                },
              ]
            : undefined
        }
      />
      {showContents && (
        <TableOfContents
          items={[
            ...topic.usages.map((usage, index) => ({
              href: `grammar-usage-${index + 1}`,
              label: usage.title,
            })),
            ...topic.warnings.map((warning, index) => ({
              href: `grammar-warning-${index + 1}`,
              label: warning.title,
            })),
            { href: "grammar-quick-rule", label: "Regra rápida" },
            { href: "grammar-exercises", label: "Exercícios" },
          ]}
        />
      )}
      {topic.id === "punctuation" ? content : <Card title={topic.title}>{content}</Card>}
      <div id={showContents ? "grammar-exercises" : undefined} className="scroll-mt-4">
        <GrammarExercises
          topicId={topic.id}
          onCompletionChange={setExercisesComplete}
        />
      </div>
      <div ref={endRef} className="h-px" aria-hidden="true" />
    </div>
  );
}
