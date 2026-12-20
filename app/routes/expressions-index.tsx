import { PageHeader } from "@/components/content/PageHeader";
import { CollectionLinkList } from "@/components/content/CollectionLinkList";
import { Surface } from "@/components/ui/Surface";
import { expressionsCollectionLinks } from "@/data/language/expressions/collections";

export default function ExpressionsIndex() {
  return (
    <div>
      <PageHeader
        eyebrow="Language • Expressions"
        title="Expressions"
        description="Business and everyday English expressions, lesson by lesson."
      />

      <Surface>
        <CollectionLinkList items={expressionsCollectionLinks} />
      </Surface>
    </div>
  );
}
