import {
  audio,
  content,
  dictionary,
  phonetics,
  type ContentValue,
} from "@/helpers/content";
import {
  loadDictionaryWord,
  dictionaryImages,
  type DictionaryImages,
} from "@/utils/loadDictionaryWord";
import { Text } from "@/components/content/Text";
import { ChevronLeft, ChevronRight, Dot } from "lucide-react";
import { Image } from "@/components/ui/Image";
import { Button } from "@/components/ui/Button";

import { InlineRichContent } from "@/components/content/InlineRichContent";
import type { RichContent } from "@/helpers/content";

import { useState, useRef, useEffect } from "react";

type CarouselWord = {
  src?: string;
  alt?: string;
  dictionary?: string;
  word?: string;
  img?: number;
  content?: RichContent;
};

type ResolvedWord = {
  enDefinition?: string;
  phonetics?: string;
  imgs?: DictionaryImages;
};

const toPlainText = (value: unknown): string => {
  if (typeof value === "string") return value;
  if (Array.isArray(value)) return value.map(toPlainText).join("");
  if (!value || typeof value !== "object") return "";

  const item = value as Record<string, unknown>;
  if (typeof item.part === "string") return item.part;

  return toPlainText(item.parts ?? item.content);
};

type MatchingContentItem = {
  display?: string;
  as?: string;
  parts?: ContentValue[];
  word?: string;
};

type CarouselProps = {
  instruction?: string;
  matchingContent?: MatchingContentItem[];
  words?: CarouselWord[];
  imgs?: CarouselWord[];
  aspectRatio?: "square" | "wide";
};

export const Carousel = ({
  instruction,
  matchingContent,
  words,
  imgs,
  aspectRatio,
}: CarouselProps) => {
  const finalWords = words || imgs || [];
  const finalWordsSignature = JSON.stringify(finalWords);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [visibleContentIndex, setVisibleContentIndex] = useState(0);
  const [isContentVisible, setIsContentVisible] = useState(true);
  const carouselRef = useRef<HTMLDivElement | null>(null);
  const cardRef = useRef<(HTMLDivElement | null)[]>([]);
  const [resolvedWords, setResolvedWords] = useState<
    Record<string, ResolvedWord>
  >({});

  useEffect(() => {
    const loadWords = async () => {
      const entries = await Promise.all(
        finalWords.map(async (word) => {
          if (!word.word) return null;

          const foundWord = await loadDictionaryWord(word.word);
          if (!foundWord) return null;

          return [word.word, foundWord] as const;
        }),
      );

      setResolvedWords(
        Object.fromEntries(entries.filter((entry) => entry !== null)),
      );
    };

    loadWords();
  }, [finalWordsSignature]);

  useEffect(() => {
    if (currentIndex === visibleContentIndex) {
      setIsContentVisible(true);
      return;
    }

    setIsContentVisible(false);

    const timeout = window.setTimeout(() => {
      setVisibleContentIndex(currentIndex);
      setIsContentVisible(true);
    }, 180);

    return () => window.clearTimeout(timeout);
  }, [currentIndex, visibleContentIndex]);

  const scrollLeft = () => {
    setCurrentIndex((prev) => (prev > 0 ? prev - 1 : prev));

    carouselRef.current?.scrollBy({
      left: -320,
      behavior: "smooth",
    });
  };

  const currentImg = finalWords[visibleContentIndex];

  const currentContent =
    currentImg?.content ??
    (currentImg?.word && resolvedWords[currentImg.word]?.enDefinition
      ? content({
          parts: [resolvedWords[currentImg.word]!.enDefinition!],
        })
      : undefined);

  const currentResolvedSrc =
    currentImg?.word &&
    dictionaryImages(resolvedWords[currentImg.word])[currentImg.img ?? 0]?.src;
  const currentHasVisual = Boolean(
    currentImg?.src || currentImg?.dictionary || currentResolvedSrc,
  );

  const scrollRight = () => {
    setCurrentIndex((prev) => (prev < finalWords.length - 1 ? prev + 1 : prev));

    carouselRef.current?.scrollBy({
      left: 320,
      behavior: "smooth",
    });
  };

  const matchingContentElement = matchingContent ? (
    <div
      className={`
        mx-auto
        h-20
        mb-4
        py-1 px-2
        overflow-x-auto
        border
        border-gray-300
        rounded-lg
        ${aspectRatio === "wide" ? "max-w-150" : "max-w-100"}
      `}
    >
      {matchingContent.map((item, index) => {
        const display =
          item.display === "block" || item.display === "inline"
            ? item.display
            : undefined;
        const as = item.as === "p" || item.as === "span" ? item.as : undefined;
        const dictionaryPhonetics = item.word
          ? resolvedWords[item.word]?.phonetics
          : undefined;
        const parts =
          item.parts ??
          (item.word
            ? [
                audio(item.word),
                item.word,
                ...(dictionaryPhonetics
                  ? [" ", phonetics(dictionaryPhonetics)]
                  : []),
              ]
            : []);

        return (
          <span key={index} className="inline-flex items-center">
            <Text
              display={display}
              as={as}
              value={content({ parts })}
            />
            {index < matchingContent.length - 1 && (
              <Dot className="inline size-4" />
            )}
          </span>
        );
      })}
    </div>
  ) : null;

  const currentContentElement = currentContent && currentHasVisual ? (
    <div
      className={`
        mx-auto
        h-20
        mb-4
        py-1 px-2
        overflow-x-auto
        border
        border-gray-300
        rounded-lg
        ${aspectRatio === "wide" ? "max-w-180" : "max-w-100"}
      `}
    >
      <div
        className={`
          transition-opacity
          duration-200
          ease-in-out
          ${isContentVisible ? "opacity-100" : "opacity-0"}
        `}
      >
        {/* Meaning */}
        <span className="font-bold">
          {aspectRatio === "wide" ? null : "Meaning:"}
        </span>{" "}
        <InlineRichContent value={currentContent} />
      </div>
    </div>
  ) : null;

  const paginationElement = (
    <div className="mt-3 mb-4 flex justify-center gap-2">
      {finalWords.map((_, index) => (
        <button
          key={index}
          type="button"
          aria-label={`Show image ${index + 1}`}
          aria-current={currentIndex === index}
          onClick={() => {
            setCurrentIndex(index);
            cardRef.current[index]?.scrollIntoView({
              behavior: "smooth",
              inline: "start",
            });
          }}
          className={`
            size-2
            cursor-pointer
            rounded-full
            ${currentIndex === index ? "bg-black" : "bg-slate-300"}
          `}
        />
      ))}
    </div>
  );

  return (
    <>
      <p className="font-bold mb-4">{instruction}</p>
      {aspectRatio !== "square" && matchingContentElement}
      <div
        className={`
        relative
        mx-auto
        ${aspectRatio === "wide" ? "max-w-180" : "max-w-100"}
        `}
      >
        <Button
          ariaLabel="Previous image"
          icon={<ChevronLeft />}
          disabled={currentIndex === 0}
          onClick={scrollLeft}
          className="absolute! left-3 top-1/2 z-10 size-10! -translate-y-1/2 rounded-full! p-[3px]! opacity-75 transition-opacity hover:opacity-100 [&>span]:rounded-full!"
        />

        <div
          className={`
            flex
            gap-[0.7em]
            overflow-x-auto
            scroll-smooth
            snap-x
            snap-mandatory
            [&::-webkit-scrollbar]:hidden
            mb-4
          `}
          ref={carouselRef}
          onScroll={() => {
            const carousel = carouselRef.current;

            if (!carousel) return;

            const closestIndex = cardRef.current.findIndex((card) => {
              if (!card) return false;

              return (
                Math.abs(card.offsetLeft - carousel.scrollLeft) <
                card.offsetWidth / 2
              );
            });

            if (closestIndex !== -1) {
              setCurrentIndex((current) =>
                current === closestIndex ? current : closestIndex,
              );
            }
          }}
        >
          {finalWords.map((word, index) => {
            const resolvedSrc =
              dictionaryImages(resolvedWords[word.word ?? ""])[word.img ?? 0]
                ?.src;
            const hasVisual = Boolean(
              word.src || word.dictionary || (word.word && resolvedSrc),
            );
            const accessibleLabel =
              word.alt && !word.alt.startsWith("Add a supporting image")
                ? word.alt
                : toPlainText(word.content) || `Text prompt ${index + 1}`;
            return (
              <div
                key={index}
                ref={(el) => {
                  cardRef.current[index] = el;
                }}
                className={`
                  flex-none
                  basis-full
                  snap-start
                  h-full
                   ${aspectRatio === "wide" ? "aspect-16/10" : "aspect-square"}
                `}
              >
                {word.src && (
                  <Image
                    src={word.src}
                    alt={word.alt || `carousel-image-${index}`}
                    rounded={false}
                  />
                )}
                {word.dictionary && (
                  <Image
                    src={dictionary(word.dictionary)}
                    alt={word.alt || `carousel-image-${index}`}
                    rounded={false}
                  />
                )}

                {word.word && resolvedSrc && (
                  <Image
                    src={dictionary(resolvedSrc)}
                    alt={word.alt || word.word}
                    rounded={false}
                  />
                )}

                {!hasVisual && (
                  <div
                    role="img"
                    aria-label={accessibleLabel}
                    className="flex h-full w-full items-center justify-center rounded-lg border border-slate-300 bg-slate-100 p-8 text-center text-lg font-semibold text-slate-700"
                  >
                    <InlineRichContent
                      value={word.content ?? [word.alt || "Discussion prompt"]}
                    />
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <Button
          ariaLabel="Next image"
          icon={<ChevronRight />}
          disabled={currentIndex === finalWords.length - 1}
          onClick={scrollRight}
          className="absolute! right-3 top-1/2 z-10 size-10! -translate-y-1/2 rounded-full! p-[3px]! opacity-75 transition-opacity hover:opacity-100 [&>span]:rounded-full!"
        />
      </div>
      {paginationElement}
      {aspectRatio === "square" && currentContentElement}
      {aspectRatio === "square" && matchingContentElement}
      {aspectRatio !== "square" && currentContentElement}
    </>
  );
};
