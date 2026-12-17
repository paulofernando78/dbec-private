import { ActionTextRow } from "@/components/content/ActionTextRow";
import { InlineRichContent } from "@/components/content/InlineRichContent";
import { Audio } from "@/components/ui/Audio";
import { portuguese } from "@/helpers/content";

export type SpecialAttentionNote = {
  english: string;
  portuguese: string;
};

type SpecialAttentionProps = {
  notes: readonly SpecialAttentionNote[];
  /** Mostra a tradução sob cada nota. */
  showPortuguese?: boolean;
  title?: string;
  id?: string;
  className?: string;
};

/**
 * Bloco “For Special Attention” das lessons: notas curtas sobre o uso das palavras da unidade.
 */
export function SpecialAttention({
  notes,
  showPortuguese = false,
  title = "For Special Attention",
  id,
  className = "mt-4",
}: SpecialAttentionProps) {
  const headingId = id ? `${id}-heading` : undefined;

  return (
    <section
      id={id}
      className={`${className} scroll-mt-4 rounded-xl bg-(--surface) p-4 sm:p-6`}
      aria-labelledby={headingId}
    >
      <h3 id={headingId} className="text-2xl font-black">
        {title}
      </h3>
      <ul className="mt-3 space-y-2 text-sm leading-6">
        {notes.map((note) => (
          <ActionTextRow
            key={note.english}
            as="li"
            gap="gap-2"
            action={
              <Audio
                asButton
                src=""
                fallbackText={note.english}
                speechLang="en-US"
                ariaLabel={`Play ${note.english}`}
              />
            }
          >
            {note.english}
            {showPortuguese && (
              <p className="mt-1 text-slate-600 dark:text-slate-300">
                <InlineRichContent value={[portuguese(note.portuguese)]} />
              </p>
            )}
          </ActionTextRow>
        ))}
      </ul>
    </section>
  );
}
