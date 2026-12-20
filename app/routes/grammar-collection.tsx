import { useEffect, useState } from "react";
import { Navigate, useParams } from "react-router";

import { CollectionLinkList } from "@/components/content/CollectionLinkList";
import { PageHeader } from "@/components/content/PageHeader";
import { Surface } from "@/components/ui/Surface";
import { grammarTopicsById } from "@/data/language/grammar";
import { grammarSectionsBySlug } from "@/data/language/grammar/sections";
import {
  isGrammarTopicCompleted,
  subscribeToGrammarProgress,
} from "@/utils/grammar-progress";

export default function GrammarCollection() {
  const { section: sectionSlug } = useParams();
  const [, setProgressVersion] = useState(0);

  useEffect(
    () => subscribeToGrammarProgress(() => setProgressVersion((version) => version + 1)),
    [],
  );

  const section = sectionSlug ? grammarSectionsBySlug[sectionSlug] : undefined;

  if (!section) {
    return <Navigate to="/grammar/collections/verb-tenses" replace />;
  }

  return (
    <div>
      <PageHeader
        eyebrow="Language • Grammar"
        title={section.title}
        description={section.description}
      />

      <Surface>
        <CollectionLinkList
          items={section.topics.flatMap((topicId) => {
            const topic = grammarTopicsById[topicId];
            if (!topic) return [];
            return [
              {
                href: `/grammar/${topic.id}`,
                title: topic.title,
                description:
                  "englishTitle" in topic ? topic.englishTitle : undefined,
                completed: isGrammarTopicCompleted(topic.id),
              },
            ];
          })}
        />
      </Surface>
    </div>
  );
}
