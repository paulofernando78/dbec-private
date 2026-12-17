import { TableOfContents } from "@/components/content/TableOfContents";

export type EverydayLessonSectionKey =
  | "key-vocabulary"
  | "listen"
  | "listen-steps"
  | "special-attention"
  | "practice"
  | "retell-the-steps"
  | "questions";

export const everydayLessonSectionLabels: Record<
  EverydayLessonSectionKey,
  string
> = {
  "key-vocabulary": "Key Vocabulary",
  listen: "Listen",
  "listen-steps": "Listen Steps",
  "special-attention": "For Special Attention",
  practice: "Practice",
  "retell-the-steps": "Retell the steps",
  questions: "Questions",
};

export type EverydayLessonTableOfContentsProps = {
  /** Rota da lesson; cada secção abre em `${basePath}/${slug}`. */
  basePath: string;
  pages: readonly { slug: string; title: string }[];
};

/** O mesmo sumário usado em todas as lessons de Everyday Activities. */
export function EverydayLessonTableOfContents({
  basePath,
  pages,
}: EverydayLessonTableOfContentsProps) {
  return (
    <TableOfContents
      items={pages.map((page) => ({
        to: `${basePath}/${page.slug}`,
        label: page.title,
      }))}
    />
  );
}
