import { PageHeader } from "@/components/content/PageHeader";
import { InlineRichContent } from "@/components/content/InlineRichContent/InlineRichContent";
import { Surface } from "@/components/ui/Surface";
import { vocabularyTopicsById, type VocabularyTopicId } from "@/data/language/vocabulary/which-one";
import { VocabularyTopic } from "@/features/Vocabulary";
import { Navigate, useParams } from "react-router";

export default function VocabularyTopicPage() {
  const { topic: topicId } = useParams();
  if (!topicId || !Object.hasOwn(vocabularyTopicsById, topicId)) {
    return <Navigate to="/vocabulary" replace />;
  }

  const topic = vocabularyTopicsById[topicId as VocabularyTopicId];

  return (
    <article className="space-y-4">
      <PageHeader eyebrow="Vocabulary • Qual usar?" title={topic.title} />
      <Surface>
        <p lang="pt-BR" className="mb-4 text-black dark:text-white">
          <InlineRichContent value={topic.description} />
        </p>
        <VocabularyTopic topic={topic} />
      </Surface>
    </article>
  );
}
