import { useEffect, useState } from "react";

import { Carousel } from "@/components/ui/Carousel";
import { ImageQuiz } from "@/features/exercises/ImageQuiz";
import { wordAudio } from "@/helpers/content";
import { loadDictionaryWord } from "@/utils/loadDictionaryWord";

export type KeyVocabularyWord = {
  word: string;
  /** Índice da imagem do verbete no dicionário (padrão `0`). */
  img?: number;
};

export type KeyVocabularyGroup = {
  /** Ex.: `"Verbs"`, `"Nouns"`, `"Adjectives"`. */
  heading?: string;
  words: readonly (string | KeyVocabularyWord)[];
};

type KeyVocabularyProps = {
  groups: readonly KeyVocabularyGroup[];
  title?: string;
  id?: string;
  className?: string;
};

const vocabularyAudio = (word: string) =>
  wordAudio(`${word.toLowerCase().replaceAll(" ", "-")}.mp3`);

/**
 * Bloco “Key Vocabulary” das lessons: o quiz de imagens, com a imagem da
 * palavra à esquerda, as opções à direita e o significado por baixo.
 * As imagens vêm do dicionário (`imgs` do verbete). Palavras sem imagem no
 * dicionário (por exemplo as das Everyday Activities) continuam no carrossel.
 */
export function KeyVocabulary({
  groups,
  title = "Key Vocabulary",
  id,
  className = "mt-4",
}: KeyVocabularyProps) {
  const headingId = id ? `${id}-heading` : undefined;
  const words = groups.flatMap((group) =>
    group.words.map((entry) => {
      const { word, img } =
        typeof entry === "string" ? { word: entry, img: 0 } : entry;

      return { word, img: img ?? 0 };
    }),
  );
  const wordsSignature = words
    .map((item) => `${item.word}:${item.img}`)
    .join("|");
  const [hasImages, setHasImages] = useState<boolean | null>(null);

  useEffect(() => {
    let active = true;

    setHasImages(null);

    Promise.all(words.map((item) => loadDictionaryWord(item.word))).then(
      (entries) => {
        if (!active) return;

        setHasImages(
          entries.some((entry, index) =>
            Boolean(entry?.imgs?.[words[index].img]?.src),
          ),
        );
      },
    );

    return () => {
      active = false;
    };
    // `wordsSignature` resume a lista de palavras da secção.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [wordsSignature]);

  const carouselWords = words.map(({ word }) => ({
    word,
    alt: word,
    content: [{ part: word, audio: vocabularyAudio(word) }],
  }));

  return (
    <section
      id={id}
      className={`${className} scroll-mt-4 rounded-xl bg-(--surface) p-4 sm:p-6`}
      aria-labelledby={hasImages === false ? headingId : undefined}
    >
      {hasImages ? (
        <ImageQuiz words={words} />
      ) : hasImages === false ? (
        <>
          <h3 id={headingId} className="mb-4 text-2xl font-black">
            {title}
          </h3>
          <Carousel words={carouselWords} />
        </>
      ) : null}
    </section>
  );
}
