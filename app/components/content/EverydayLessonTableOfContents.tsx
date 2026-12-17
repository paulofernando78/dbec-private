import { TableOfContents } from "@/components/content/TableOfContents";

type EverydayLessonTableOfContentsProps = {
  /** Atalhos só aparecem nas lessons que têm estes blocos na página. */
  hasKeyVocabulary?: boolean;
  hasSpecialAttention?: boolean;
};

/** O mesmo sumário usado em todas as lessons de Everyday Activities. */
export function EverydayLessonTableOfContents({
  hasKeyVocabulary = false,
  hasSpecialAttention = false,
}: EverydayLessonTableOfContentsProps) {
  const sections = [
    { href: "listen-full-audio", label: "Listen full audio" },
    { href: "listen-steps", label: "Listen steps" },
    ...(hasKeyVocabulary
      ? [{ href: "key-vocabulary", label: "Key Vocabulary" }]
      : []),
    ...(hasSpecialAttention
      ? [{ href: "special-attention", label: "For Special Attention" }]
      : []),
    { href: "practice", label: "Practice" },
    { href: "retell-the-steps", label: "Retell the steps" },
    { href: "questions", label: "Questions" },
  ];

  return (
    <TableOfContents
      items={sections.map((section, index) => ({
        ...section,
        label: `${index + 1}. ${section.label}`,
      }))}
    />
  );
}
