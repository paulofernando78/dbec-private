import { useEffect, useRef, useState, type PointerEvent } from "react";
import { createPortal } from "react-dom";
import { Search, X, Dot } from "lucide-react";

import { Portuguese } from "@/components/content/Portuguese";
import { ActionTextRow } from "@/components/content/ActionTextRow";
import { Audio } from "@/components/ui/Audio";
import { Button } from "@/components/ui/Button";
import { Image } from "@/components/ui/Image";
import { dictionary } from "@/helpers/content";
import { useSession } from "@/hooks/useSession";
import {
  dictionaryImages,
  dictionaryInflections,
  dictionarySeeAlsoImages,
  dictionarySeeAlsoWords,
  type DictionaryDefinition,
  type DictionaryExample,
  type DictionaryImage,
} from "@/utils/loadDictionaryWord";
import {
  dictionaryTtsFolder,
  ttsAudioName,
  ttsAudioUrl,
} from "@/utils/tts-audio-url";
import { requestDictionarySearch } from "@/utils/dictionary-search";

type DictionaryWordCardProps = {
  entry: DictionaryDefinition;
};

const toTerms = (value?: string[] | string): string[] => {
  if (!value) return [];
  const terms = Array.isArray(value) ? value : value.split(",");
  return terms.map((term) => term.trim()).filter(Boolean);
};

function DictionaryRelatedTerms({ terms }: { terms: string[] }) {
  return (
    <>
      {terms.map((term, index) => (
        <span key={`${term}-${index}`}>
          {index > 0 && ", "}
          <button
            type="button"
            onClick={() => requestDictionarySearch(term)}
            className="inline cursor-pointer text-left underline decoration-dotted underline-offset-2 transition-colors hover:text-blue-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 dark:hover:text-blue-400"
          >
            {term}
          </button>
        </span>
      ))}
    </>
  );
}

function DictionaryImageGallery({
  images,
  word,
  onExpand,
}: {
  images: DictionaryImage[];
  word: string;
  onExpand: (image: { src: string; alt: string }) => void;
}) {
  const imagesRef = useRef<HTMLDivElement>(null);
  const imageDragRef = useRef<{
    pointerId: number;
    startX: number;
    startScrollLeft: number;
  } | null>(null);
  const pendingScrollLeftRef = useRef<number | null>(null);
  const frameRef = useRef<number | null>(null);
  const [isDraggingImages, setIsDraggingImages] = useState(false);

  const applyPendingScroll = () => {
    if (frameRef.current !== null) {
      cancelAnimationFrame(frameRef.current);
      frameRef.current = null;
    }

    const row = imagesRef.current;
    const next = pendingScrollLeftRef.current;
    pendingScrollLeftRef.current = null;
    if (row && next !== null) {
      row.scrollLeft = next;
    }
  };

  const scheduleScroll = (left: number) => {
    pendingScrollLeftRef.current = left;
    if (frameRef.current !== null) return;

    frameRef.current = requestAnimationFrame(() => {
      frameRef.current = null;
      const row = imagesRef.current;
      const next = pendingScrollLeftRef.current;
      pendingScrollLeftRef.current = null;
      if (row && next !== null) {
        row.scrollLeft = next;
      }
    });
  };

  useEffect(
    () => () => {
      if (frameRef.current !== null) {
        cancelAnimationFrame(frameRef.current);
      }
    },
    [],
  );

  const startImageDrag = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "touch" || event.button !== 0) return;
    if ((event.target as HTMLElement).closest("button")) return;

    const row = imagesRef.current;
    if (!row) return;

    imageDragRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startScrollLeft: row.scrollLeft,
    };
    setIsDraggingImages(true);
    row.setPointerCapture(event.pointerId);
  };

  const moveImageDrag = (event: PointerEvent<HTMLDivElement>) => {
    const drag = imageDragRef.current;
    const row = imagesRef.current;
    if (!drag || !row || drag.pointerId !== event.pointerId) return;

    scheduleScroll(drag.startScrollLeft - (event.clientX - drag.startX));
  };

  const endImageDrag = (event: PointerEvent<HTMLDivElement>) => {
    const drag = imageDragRef.current;
    const row = imagesRef.current;
    if (!drag || !row || drag.pointerId !== event.pointerId) return;

    imageDragRef.current = null;
    applyPendingScroll();
    setIsDraggingImages(false);
    if (row?.hasPointerCapture(event.pointerId)) {
      row.releasePointerCapture(event.pointerId);
    }
  };

  return (
    <div
      ref={imagesRef}
      onPointerDown={startImageDrag}
      onPointerMove={moveImageDrag}
      onPointerUp={endImageDrag}
      onPointerCancel={endImageDrag}
      onDragStart={(event) => event.preventDefault()}
      style={{ scrollBehavior: "auto" }}
      className={`flex w-full min-w-0 select-none gap-3 overflow-x-auto overscroll-x-contain ${
        isDraggingImages ? "cursor-grabbing" : "cursor-grab"
      }`}
    >
      {images.map((image, index) => {
        if (!image.src) return null;

        const src = dictionary(image.src);
        const alt = image.alt || word;

        return (
          <div
            key={`${image.src}-${index}`}
            className="relative max-w-full shrink-0 p-[0.1rem]"
          >
            <Image
              src={src}
              alt={alt}
              width={220}
              height={220}
              className="object-contain shadow-[0_0_1px]"
            />
            <Button
              ariaLabel={`Ampliar imagem de ${word}`}
              icon={<Search />}
              onClick={() => onExpand({ src, alt })}
              className="absolute! right-2 top-2 z-10 size-9! bg-white/90! shadow-md"
            />
          </div>
        );
      })}
    </div>
  );
}

export function DictionaryWordCard({ entry }: DictionaryWordCardProps) {
  const session = useSession();
  const ttsFolder = dictionaryTtsFolder(entry.word);
  const ttsName = ttsAudioName(entry.word);
  const [expandedImage, setExpandedImage] = useState<{
    src: string;
    alt: string;
  } | null>(null);
  const galleryImages = dictionaryImages(entry).filter((image) =>
    Boolean(image.src),
  );
  const synonymTerms = toTerms(entry.synonyms);
  const antonymTerms = toTerms(entry.antonyms);
  const seeAlsoTerms = dictionarySeeAlsoWords(entry);
  const seeAlsoGalleryImages = dictionarySeeAlsoImages(entry).filter((image) =>
    Boolean(image.src),
  );

  // O verbete pode declarar `imgs` depois de `ptDefinition` (exibido antes dos
  // exemplos) ou no fim do verbete, depois de exemplos/seeAlso/notes (exibido
  // no bloco final, antes das notas).
  const entryKeyOrder = Object.keys(entry);
  const imgsKeyIndex = entryKeyOrder.indexOf("imgs");
  const contentKeyIndexes = ["senses", "examples", "synonyms", "antonyms", "seeAlso", "notes"]
    .map((key) => entryKeyOrder.indexOf(key))
    .filter((index) => index !== -1);
  const imgsAtEnd =
    imgsKeyIndex !== -1 &&
    contentKeyIndexes.length > 0 &&
    imgsKeyIndex > Math.max(...contentKeyIndexes);

  const inflections = dictionaryInflections(entry);
  const partsOfSpeech = (entry.partOfSpeech ?? "")
    .toLowerCase()
    .split(/[^a-z]+/)
    .filter(Boolean);
  const inflectionRows: { label: string; value: string }[] = [];

  if (partsOfSpeech.includes("noun") && inflections.plural) {
    inflectionRows.push({ label: "plural", value: inflections.plural });
  }
  if (partsOfSpeech.includes("verb")) {
    if (inflections["present participle"]) {
      inflectionRows.push({
        label: entry.stative ? "gerund / participle" : "progressive",
        value: inflections["present participle"],
      });
    }
    if (inflections.past) {
      inflectionRows.push({ label: "past", value: inflections.past });
    }
    if (inflections["past participle"]) {
      inflectionRows.push({
        label: "participle",
        value: inflections["past participle"],
      });
    }
    if (inflections["third-person singular"]) {
      inflectionRows.push({
        label: "3rd person",
        value: inflections["third-person singular"],
      });
    }
  }

  const renderImage = (image: DictionaryImage, index: number) => {
    if (!image.src) return null;

    const src = dictionary(image.src);
    const alt = image.alt || entry.word;

    return (
      <div
        key={`${image.src}-${index}`}
        className="relative max-w-full shrink-0 p-[0.1rem]"
      >
        <Image
          src={src}
          alt={alt}
          width={220}
          height={220}
          className="object-contain shadow-[0_0_1px]"
        />
        <Button
          ariaLabel={`Ampliar imagem de ${entry.word}`}
          icon={<Search />}
          onClick={() => setExpandedImage({ src, alt })}
          className="absolute! right-2 top-2 z-10 size-9! bg-white/90! shadow-md"
        />
      </div>
    );
  };

  const renderExampleRows = (
    examples: DictionaryExample[],
    startIndex = 0,
  ) => (
    <div className="grid gap-2">
      {examples.map((example, index) => {
        const globalIndex = startIndex + index;
        const exampleImage = example.img;

        return (
          <ActionTextRow
            key={globalIndex}
            as="div"
            gap="gap-2"
            textAtTop
            action={
              example.enExample ? (
                <Audio
                  asButton
                  src={
                    session
                      ? ttsAudioUrl(example.enExample, {
                          folder: ttsFolder,
                          name: `${ttsName}-example${globalIndex === 0 ? "" : `-${globalIndex + 1}`}`,
                          kind: "example",
                        })
                      : ""
                  }
                  fallbackText={example.enExample}
                  speechLang="en-US"
                  ariaLabel={`Play example: ${example.enExample}`}
                  wrapperClassName="shrink-0"
                />
              ) : null
            }
          >
            <div className="grid gap-2">
              <div>
                {example.enExample && <span>{example.enExample}</span>}
                {example.ptExample && (
                  <>
                    <span> — </span>
                    <Portuguese>{example.ptExample}</Portuguese>
                  </>
                )}
              </div>
              {exampleImage?.src && renderImage(exampleImage, globalIndex)}
            </div>
          </ActionTextRow>
        );
      })}
    </div>
  );

  let senseExampleCursor = 0;
  const senseRows = (entry.senses ?? []).map((sense, senseIndex) => {
    const examples = sense.examples ?? [];
    const startIndex = senseExampleCursor;
    senseExampleCursor += examples.length;
    return { sense, senseIndex, examples, startIndex };
  });

  useEffect(() => {
    if (!expandedImage) return;

    const previousOverflow = document.body.style.overflow;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setExpandedImage(null);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", closeOnEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [expandedImage]);

  const ukSpelling = entry.ukSpelling;
  const ukWord = ukSpelling?.word || entry.word;
  const ukTtsFolder = dictionaryTtsFolder(ukWord);
  const ukTtsName = ttsAudioName(ukWord);
  const hasUkNote = Boolean(ukSpelling?.word || ukSpelling?.phonetics);
  const hasDifferentUkPronunciation = Boolean(
    ukSpelling?.phonetics && ukSpelling.phonetics !== entry.phonetics,
  );

  const gallery = galleryImages.length > 0 && (
    <DictionaryImageGallery
      images={galleryImages}
      word={entry.word}
      onExpand={setExpandedImage}
    />
  );

  return (
    <>
      <article className="flex flex-col gap-2 min-w-0 max-w-full rounded-xl bg-(--white) p-4 text-(--text-color)">
        {/* word */}
        <header className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Audio
                asButton
                src={
                  session
                    ? ttsAudioUrl(entry.word, {
                        folder: ttsFolder,
                        name: ttsName,
                        kind: "word",
                      })
                    : ""
                }
                fallbackText={entry.word}
                speechLang="en-US"
                ariaLabel={`Play ${entry.word}`}
                wrapperClassName="shrink-0"
              />
              {/* word */}
              <h3 className="font-black">{entry.word}</h3>
            </div>

            {/* partOFSpeech */}
            <div className="leading-snug">
              {entry.partOfSpeech && (
                <span className="font-serif italic text-slate-500">
                  {entry.partOfSpeech}
                </span>
              )}
              {entry.partOfSpeech && entry.phonetics && " "}
              {/* phonetics */}
              {entry.phonetics && (
                <span className="whitespace-nowrap font-serif text-blue-600 dark:text-blue-400">
                  {entry.phonetics}
                </span>
              )}
            </div>

            {/* inflections (plural / verb forms) */}
            {inflectionRows.map(({ label, value }) => (
              <div key={label} className="flex gap-2">
                <span className="font-serif italic text-slate-500">
                  {label}
                </span>{" "}
                <span className="font-black">{value}</span>
              </div>
            ))}

            {/* UK spelling / pronunciation */}
            {hasUkNote && (
              <div className="flex flex-wrap items-center gap-2 mt-2">
                {hasDifferentUkPronunciation && (
                  <Audio
                    asButton
                    src={
                      session
                        ? ttsAudioUrl(ukWord, {
                            folder: ukTtsFolder,
                            name: ukTtsName,
                            kind: "word",
                            accent: "uk",
                          })
                        : ""
                    }
                    fallbackText={ukWord}
                    speechLang="en-GB"
                    ariaLabel={`Play UK pronunciation: ${ukWord}`}
                    wrapperClassName="shrink-0"
                  />
                )}
                <span className="font-serif italic text-slate-500">UK</span>
                {ukSpelling?.word && (
                  <span className="font-black">{ukSpelling.word}</span>
                )}
                {ukSpelling?.phonetics && (
                  <span className="font-serif text-blue-600 dark:text-blue-400">
                    {ukSpelling.phonetics}
                  </span>
                )}
              </div>
            )}
          </div>
        </header>

        {/* definitions / senses */}
        {senseRows.length > 0 ? (
          <ul className="mb-3.25 grid list-disc gap-3">
            {senseRows.map(({ sense, senseIndex, examples, startIndex }) => (
              <li key={senseIndex} className="grid gap-2">
                <div>
                  {sense.enDefinition && <p><Dot className="inline stroke-4"/>{sense.enDefinition}</p>}
                  {sense.ptDefinition && (
                    <Portuguese>{sense.ptDefinition}</Portuguese>
                  )}
                </div>
                {examples.length > 0 &&
                  renderExampleRows(examples, startIndex)}
              </li>
            ))}
          </ul>
        ) : (
          (entry.enDefinition || entry.ptDefinition) && (
            <div>
              {entry.enDefinition && <p>{entry.enDefinition}</p>}
              {entry.ptDefinition && (
                <Portuguese>{entry.ptDefinition}</Portuguese>
              )}
            </div>
          )
        )}

        {/* imgs */}
        {!imgsAtEnd && galleryImages.length > 0 && (
          <div className="mb-4">{gallery}</div>
        )}

        {/* examples */}
        {senseRows.length === 0 && entry.examples?.length ? (
          <div className="mb-3.25">
            {renderExampleRows(entry.examples, 0)}
          </div>
        ) : null}

        {/* synonyms / antonyms / see also / notes */}
        <div className="flex flex-col gap-2 text-sm">
          {/* synonyms */}
          {synonymTerms.length > 0 && (
            <p>
              <span className="font-serif font-bold">synonyms:</span>{" "}
              <DictionaryRelatedTerms terms={synonymTerms} />
            </p>
          )}
          {/* antonyms */}
          {antonymTerms.length > 0 && (
            <p>
              <span className="font-serif font-bold">antonyms:</span>{" "}
              <DictionaryRelatedTerms terms={antonymTerms} />
            </p>
          )}
          {/* see also */}
          {seeAlsoTerms.length > 0 && (
            <div className="flex flex-col gap-2">
              <p>
                <span className="font-serif font-bold">see also:</span>{" "}
                <DictionaryRelatedTerms terms={seeAlsoTerms} />
              </p>
              {seeAlsoGalleryImages.length > 0 && (
                <div className="my-2">
                  <DictionaryImageGallery
                    images={seeAlsoGalleryImages}
                    word={entry.word}
                    onExpand={setExpandedImage}
                  />
                </div>
              )}
            </div>
          )}
          {/* imgs declared at end of entry */}
          {imgsAtEnd && galleryImages.length > 0 && (
            <div className="my-2">{gallery}</div>
          )}
          {/* notes */}
          {entry.notes?.map((note, index) => (
            <div key={index}>
              <span className="font-serif font-bold">note: </span>
              {note.enNote}{" "}
              {note.ptNote && <Portuguese>{note.ptNote}</Portuguese>}
            </div>
          ))}
        </div>
      </article>

      {expandedImage &&
        createPortal(
          <div
            className="fixed inset-0 z-100 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label={`Imagem ampliada de ${entry.word}`}
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) setExpandedImage(null);
            }}
          >
            <img
              src={expandedImage.src}
              alt={expandedImage.alt}
              className="max-h-[calc(100dvh-2rem)] max-w-[calc(100vw-2rem)] object-contain"
            />
            <Button
              ariaLabel="Fechar imagem ampliada"
              icon={<X />}
              onClick={() => setExpandedImage(null)}
              className="absolute! right-4 top-4 z-10 bg-white/95! shadow-xl"
            />
          </div>,
          document.body,
        )}
    </>
  );
}
