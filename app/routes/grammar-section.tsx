import { ArrowLeft } from "lucide-react";
import { Navigate, useParams } from "react-router";

import { PageHeader } from "@/components/content/PageHeader";
import { QuickRule } from "@/components/content/QuickRule";
import { Button } from "@/components/ui/Button";
import { Surface } from "@/components/ui/Surface";
import { grammarTopicsById, type GrammarTopicId } from "@/data/language/grammar";
import { findGrammarSection } from "@/data/language/grammar/sections";
import { findGrammarTopicSection } from "@/data/language/grammar/topic-sections";
import { GrammarUsageSection, GrammarWarningSection, GrammarTopicExercises } from "@/features/Grammar";

export default function GrammarSectionPage() {
  const { topic: topicId, section: sectionSlug } = useParams();
  const topic = topicId ? grammarTopicsById[topicId as GrammarTopicId] : undefined;

  if (!topic) {
    return <Navigate to="/grammar/collections/verb-tenses" replace />;
  }

  const section = sectionSlug ? findGrammarTopicSection(topic, sectionSlug) : undefined;

  if (!section) {
    return <Navigate to={`/grammar/${topic.id}`} replace />;
  }

  const collection = findGrammarSection(topic.id);
  const indexHref = `/grammar/${topic.id}`;

  let content = <QuickRule>{topic.quickRule}</QuickRule>;

  if (section.kind === "usage" && section.index !== undefined) {
    content = <GrammarUsageSection usage={topic.usages[section.index]} />;
  } else if (section.kind === "warning" && section.index !== undefined) {
    content = (
      <GrammarWarningSection
        warning={("warnings" in topic ? topic.warnings ?? [] : [])[section.index]}
      />
    );
  }

  return (
    <div>
      <PageHeader
        eyebrow={`Language • ${collection?.title ?? "Grammar"}`}
        title={section.title}
        subtitle={topic.title}
        trail={[
          ...(collection
            ? [
                {
                  label: collection.title,
                  to: `/grammar/collections/${collection.slug}`,
                },
              ]
            : []),
          { label: topic.title, to: indexHref },
        ]}
      />
      <Surface>
        {content}
        <div className="mt-4 flex justify-end">
          <Button href={indexHref} icon={<ArrowLeft aria-hidden="true" />}>
            Table of Contents
          </Button>
        </div>
      </Surface>
      <GrammarTopicExercises topicId={topic.id} />
    </div>
  );
}
