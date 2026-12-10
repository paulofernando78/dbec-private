import { PageHeader } from "@/components/content/PageHeader";
import { CollectionLinkList } from "@/components/content/CollectionLinkList";
import { Card } from "@/components/ui/Card";
import { pronunciationSectionLinks } from "@/data/language/pronunciation/sections";

export default function PronunciationIndex() {
  return (
    <div>
      <PageHeader
        eyebrow="Language • Pronunciation"
        title="Pronunciation"
        description="Sounds, stress, linking and accents to speak more clearly."
      />

      <Card>
        <CollectionLinkList
          items={pronunciationSectionLinks.map((section) => ({
            href: `/pronunciation/${section.slug}`,
            title: section.title,
            description: section.description,
          }))}
        />
      </Card>
    </div>
  );
}
