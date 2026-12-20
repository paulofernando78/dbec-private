import { PageHeader } from "@/components/content/PageHeader";
import { TableOfContents } from "@/components/content/TableOfContents";
import { Surface } from "@/components/ui/Surface";
import type { ReactNode } from "react";
import { grammarTopicsById, type GrammarTopicId } from "@/data/language/grammar";
import { findGrammarSection } from "@/data/language/grammar/sections";
import { getGrammarTopicSections } from "@/data/language/grammar/topic-sections";
import { GrammarTopic, GrammarTopicExercises } from "@/features/Grammar";
import { Navigate, useParams } from "react-router";

export default function Grammar() {
  const { topic: topicId } = useParams();

  if (!topicId) {
    return <Navigate to="/grammar/collections/verb-tenses" replace />;
  }

  const topic = grammarTopicsById[topicId as GrammarTopicId];

  if (!topic) {
    return <Navigate to="/grammar/collections/verb-tenses" replace />;
  }

  const section = findGrammarSection(topic.id);
  const sectionTitle = section?.title ?? "Grammar";

  // Prefixos e sufixos: cada seção é uma página própria.
  const isPaged = topic.id === "prefixes-suffixes";
  // Plurais latinos: uma página longa com um índice de âncoras.
  const hasAnchors = topic.id === "latin-plurals";
  const hasTableOfContents = isPaged || hasAnchors;

  const introduction = (
    <>
      <p lang="pt-BR" className="mb-4 text-slate-500">{topic.description}</p>
      <p lang="pt-BR">{topic.introduction}</p>
    </>
  );

  const body = (
    <GrammarTopic
      topic={topic}
      hideSections={isPaged}
      sectionAnchors={hasAnchors}
      showIntroduction={false}
    />
  );

  let content: ReactNode = (
    <Surface title={topic.title}>
      {introduction}
      {body}
    </Surface>
  );

  if (hasTableOfContents) {
    // O intro fica antes do índice; o corpo só aparece nas páginas com âncoras.
    content = hasAnchors ? <Surface>{body}</Surface> : null;
  } else if (topic.id === "punctuation") {
    content = (
      <>
        {introduction}
        {body}
      </>
    );
  }

  const topicSections = getGrammarTopicSections(topic);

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
      {hasTableOfContents && (
        <Surface title={topic.title} className="mb-4">
          {introduction}
        </Surface>
      )}
      {isPaged && (
        <TableOfContents
          items={topicSections.map((topicSection) => ({
            to: `/grammar/${topic.id}/${topicSection.slug}`,
            label: topicSection.title,
          }))}
        />
      )}
      {hasAnchors && (
        <TableOfContents
          items={topicSections.map((topicSection) => ({
            href: `grammar-${topicSection.slug}`,
            label: topicSection.title,
          }))}
        />
      )}
      {content}
      {/* Tópicos com uma página por seção mantêm o índice apenas com links. */}
      {!isPaged && <GrammarTopicExercises topicId={topic.id} />}
    </div>
  );
}
