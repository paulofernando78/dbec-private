import { CollectionLinkList } from "@/components/content/CollectionLinkList";
import { PageHeader } from "@/components/content/PageHeader";
import { Surface } from "@/components/ui/Surface";
import { vocabularyTopics } from "@/data/language/vocabulary/which-one";

const alphabeticalTopics = [...vocabularyTopics].sort((a, b) =>
  a.title.localeCompare(b.title, "en"),
);

export default function VocabularyQualUsar() {
  return (
    <div>
      <PageHeader eyebrow="Language • Vocabulary" title="Qual usar?" />

      <Surface>
        <CollectionLinkList
          items={alphabeticalTopics.map((topic) => ({
            href: `/vocabulary/${topic.id}`,
            title: topic.title,
          }))}
        />
      </Surface>
    </div>
  );
}
