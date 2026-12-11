import { CollectionLinkList } from "@/components/content/CollectionLinkList";
import { PageHeader } from "@/components/content/PageHeader";
import { Card } from "@/components/ui/Card";
import { vocabularyTopics } from "@/data/language/vocabulary/which-one";

const alphabeticalTopics = [...vocabularyTopics].sort((a, b) =>
  a.title.localeCompare(b.title, "en"),
);

export default function VocabularyQualUsar() {
  return (
    <div>
      <PageHeader eyebrow="Language • Vocabulary" title="Qual usar?" />

      <Card>
        <CollectionLinkList
          items={alphabeticalTopics.map((topic) => ({
            href: `/vocabulary/${topic.id}`,
            title: topic.title,
          }))}
        />
      </Card>
    </div>
  );
}
