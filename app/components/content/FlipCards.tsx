import {
  useEffect,
  useState,
  type ReactNode,
} from "react";

import { Image } from "@/components/ui/Image";
import { dictionary } from "@/helpers/content";
import { loadDictionaryWord, dictionaryImages } from "@/utils/loadDictionaryWord";

import { FlipHorizontal2 } from "lucide-react";

import { Text } from "@/components/content/Text";
import type { ContentValue } from "@/helpers/content";

type ResolvedCardImage = {
  src: string;
  alt: string;
};

export type FlipCardItem = {
  id?: string;
  frontContent?: ReactNode;
  frontImg?: string;
  frontAlt?: string;
  frontLine?: ContentValue[];
  backContent?: ReactNode;
  backImg?: string;
  backAlt?: string;
  backLine?: ContentValue[];
  className?: string
};

type FlipCardsProps = {
  instruction?: string
  cards?: FlipCardItem[];
  /** Muda para remontar os cards e desvirar todos (ex.: depois de embaralhar). */
  resetKey?: number | string;
};

const isDirectImageSrc = (
  value: string = "",
) =>
  value.startsWith("/") ||
  value.startsWith("http://") ||
  value.startsWith("https://");

const resolveCardImage = async (
  value?: string,
  fallbackAlt?: string,
): Promise<ResolvedCardImage | null> => {
  if (!value) return null;

  if (isDirectImageSrc(value)) {
    return {
      src: value,
      alt: fallbackAlt || "",
    };
  }

  const entry = await loadDictionaryWord(value);
  const firstImage = dictionaryImages(entry)[0];

  if (!firstImage?.src) {
    return null;
  }

  return {
    src: dictionary(firstImage.src),
    alt: fallbackAlt || firstImage.alt || entry?.word || value,
  };
};

const SingleFlipCard = ({
  frontContent,
  frontImg,
  frontAlt,
  frontLine,
  backContent,
  backImg,
  backAlt,
  backLine,
  className
}: FlipCardItem) => {
  const [flipped, setFlipped] = useState(false);
  const [resolvedFrontImg, setResolvedFrontImg] =
    useState<ResolvedCardImage | null>(null);
  const [resolvedBackImg, setResolvedBackImg] =
    useState<ResolvedCardImage | null>(null);

  useEffect(() => {
    let active = true;

    resolveCardImage(frontImg, frontAlt).then((result) => {
      if (active) setResolvedFrontImg(result);
    });

    return () => {
      active = false;
    };
  }, [frontAlt, frontImg]);

  useEffect(() => {
    let active = true;

    resolveCardImage(backImg, backAlt).then((result) => {
      if (active) setResolvedBackImg(result);
    });

    return () => {
      active = false;
    };
  }, [backAlt, backImg]);

  return (
    <div className={`relative w-full aspect-square perspective-[5000px] p-1.25 ${className}`}>
      <button
        type="button"
        aria-pressed={flipped}
        aria-label={flipped ? "Show the front of the card" : "Flip the card"}
        className={`relative block w-full h-full border transition-transform duration-1000 border-slate-300 rounded-lg transform-3d cursor-pointer ${flipped ? "transform-[rotateY(180deg)]" : ""}`}
        onClick={() => setFlipped((prev) => !prev)}
      >
        <div className="absolute inset-0 w-full h-full overflow-hidden rounded-lg backface-hidden grid place-items-center bg-slate-200 transform-[rotateY(0deg)]">
          <FlipHorizontal2 className="absolute top-1.5 right-1.25 border-2 border-slate-400 rounded-full outline-2 outline-white bg-[aliceblue] z-2"/>
          {frontContent ? (
            <span className="text-center text-black text-[1rem]">
              {frontContent}
            </span>
          ) : frontLine ? (
            <span className="text-center text-black text-[1rem]
            ">
              <Text value={frontLine} />
            </span>
          ) : resolvedFrontImg ? (
            <img
              src={resolvedFrontImg.src}
              alt={resolvedFrontImg.alt}
              loading="lazy"
              className="absolute inset-0 block w-full h-full object-cover"/>
          ) : (
                <Image
                src="/media/images/icons/question-mark.gif"
                alt="Question mark gif"
                width={100}
                height={100}
            />
          )}
        </div>
        <div className="absolute inset-0 w-full h-full overflow-hidden rounded-lg grid place-items-center bg-slate-200 backface-hidden transform-[rotateY(180deg)]">
          {resolvedBackImg && (
            <img
              src={resolvedBackImg.src}
              alt={resolvedBackImg.alt}
              loading="lazy"
              className="absolute inset-0 block w-full h-full object-cover"/>
          )}
          {backContent ? (
            <span
              className={`block p-2 text-center text-black text-[1rem] ${
                resolvedBackImg
                  ? "absolute inset-x-0 bottom-0 z-2 bg-white/90 text-sm"
                  : ""
              }`}
            >
              {backContent}
            </span>
          ) : backLine ? (
            <div
              className={`p-2 text-center text-black text-[1rem] ${
                resolvedBackImg
                  ? "absolute inset-x-0 bottom-0 z-2 bg-white/90 text-sm"
                  : ""
              }`}
            >
              <Text value={backLine} />
            </div>
          ) : null}
        </div>
      </button>
    </div>
  );
};

export const FlipCards = ({
  instruction,
  cards = [],
  resetKey = 0,
}: FlipCardsProps) => {
  return (
    <>
      {instruction && <p className="mb-4 font-bold">{instruction}</p>}
      <div className="grid grid-cols-1 min-[500px]:grid-cols-2 lg:grid-cols-3 gap-2 justify-items-center mb-4">
        {cards.map((card, index) => (
          <div
            key={`${resetKey}-${card.id ?? index}`}
            className="w-full max-w-87.5"
          >
            <SingleFlipCard {...card} />
          </div>
        ))}
      </div>
    </>
  );
};
