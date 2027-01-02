import { PageHeader } from "@/components/content/PageHeader";
import { CollectionLinkList } from "@/components/content/CollectionLinkList";
import { Surface } from "@/components/ui/Surface";
import { pronunciationSectionLinks } from "@/data/language/pronunciation/sections";

export default function PronunciationIndex() {
  return (
    <div>
      <PageHeader
        eyebrow="Language • Pronunciation"
        title="Pronunciation"
        description="Sounds, stress, connected speech and accents to speak more clearly."
      />

      <Surface>
        <CollectionLinkList
          items={pronunciationSectionLinks.map((section) => ({
            href: `/pronunciation/${section.slug}`,
            title: section.title,
            description: section.description,
          }))}
        />
      </Surface>
    </div>
  );
}
