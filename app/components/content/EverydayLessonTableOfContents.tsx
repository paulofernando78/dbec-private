import { TableOfContents } from "@/components/content/TableOfContents";

/** O mesmo sumário usado em todas as lessons de Everyday Activities. */
export function EverydayLessonTableOfContents() {
  return (
    <TableOfContents
      items={[
        { href: "listen", label: "1. Listen" },
        { href: "practice", label: "2. Practice" },
        { href: "retell-the-steps", label: "3. Retell the steps" },
        { href: "questions", label: "4. Questions" },
      ]}
    />
  );
}
