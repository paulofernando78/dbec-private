import { CollectionLinkList } from "@/components/content/CollectionLinkList";
import { PageHeader } from "@/components/content/PageHeader";
import { Surface } from "@/components/ui/Surface";
import { vocabularyTopicsById } from "@/data/language/vocabulary/which-one";
import { Navigate, useLocation } from "react-router";

const sections = [
  {
    href: "/vocabulary/qual-usar",
    title: "Qual usar?",
    description: "Commonly confused English words, pair by pair.",
  },
  {
    href: "/vocabulary/como-se-diz",
    title: "Como se diz?",
    description: "Como dizer em inglês expressões e palavras do português.",
  },
  {
    href: "/vocabulary/reference/false-cognates",
    title: "Falsos cognatos",
    description: "Palavras parecidas que não significam o que parecem.",
  },
  {
    href: "/vocabulary/reference/homophones-homographs-homonyms",
    title: "Homófonos, homógrafos e homônimos",
    description: "Palavras que soam, se escrevem ou se referem de forma parecida.",
  },
] as const;

export default function VocabularyIndex() {
  const { hash, search } = useLocation();
  const legacyTopic = hash.slice(1);

  // Links antigos usavam /vocabulary#accept-vs-except.
  if (Object.hasOwn(vocabularyTopicsById, legacyTopic)) {
    return <Navigate to={{ pathname: `/vocabulary/${legacyTopic}`, search }} replace />;
  }

  return (
    <div>
      <PageHeader
        eyebrow="Language • Vocabulary"
        title="Vocabulary"
        description="Palavras parecidas, expressões e armadilhas para ampliar seu vocabulário."
      />

      <Surface>
        <CollectionLinkList items={sections} />
      </Surface>
    </div>
  );
}
