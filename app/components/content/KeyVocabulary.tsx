import { ActionTextRow } from "@/components/content/ActionTextRow";
import { Audio } from "@/components/ui/Audio";

export type KeyVocabularyGroup = {
  /** Ex.: `"Verbs"`, `"Nouns"`, `"Adjectives"`. */
  heading: string;
  words: readonly string[];
};

type KeyVocabularyProps = {
  groups: readonly KeyVocabularyGroup[];
  title?: string;
  id?: string;
  className?: string;
};

/**
 * Bloco “Key Vocabulary” das lessons: uma coluna por classe de palavra, com as palavras em duas colunas.
 */
export function KeyVocabulary({
  groups,
  title = "Key Vocabulary",
  id,
  className = "mt-6",
}: KeyVocabularyProps) {
  const headingId = id ? `${id}-heading` : undefined;

  return (
    <section
      id={id}
      className={`${className} scroll-mt-4 rounded-xl bg-(--background) p-4`}
      aria-labelledby={headingId}
    >
      <h3 id={headingId} className="mb-4 text-xl font-black">
        {title}
      </h3>
      <div
        className={`grid gap-5 sm:grid-cols-2 ${groups.length >= 3 ? "lg:grid-cols-3" : ""}`}
      >
        {groups.map((group) => (
          <div
            key={group.heading}
            className="min-w-0 rounded-xl bg-(--surface) p-4"
          >
            <h4 className="mb-3 font-black uppercase tracking-wide text-pink-700 dark:text-pink-300">
              {group.heading}
            </h4>
            <ul className="columns-2 gap-4 text-sm leading-7 lg:columns-1 xl:columns-2">
              {group.words.map((word) => (
                <ActionTextRow
                  key={word}
                  as="li"
                  gap="gap-2"
                  alignCenter
                  className="break-inside-avoid"
                  action={
                    <Audio
                      asButton
                      src=""
                      fallbackText={word}
                      speechLang="en-US"
                      ariaLabel={`Play ${word}`}
                    />
                  }
                >
                  {word}
                </ActionTextRow>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
