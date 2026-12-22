import { useEffect, useState } from "react";
import { Shuffle } from "lucide-react";

import { Phonetics } from "@/components/content/Phonetics";
import { FlipCards, type FlipCardItem } from "@/components/content/FlipCards";
import { Button } from "@/components/ui/Button";
import { dictionary } from "@/helpers/content";
import {
  loadDictionaryWord,
  dictionaryImages,
} from "@/utils/loadDictionaryWord";
import { shuffle } from "@/utils/shuffle";

type ReviewWord = {
  word: string;
  phonetic?: string;
  img?: number;
  /** Imagem própria da lesson; tem prioridade sobre a imagem do dicionário. */
  src?: string;
  alt?: string;
};

type VocabularyReviewProps = {
  words: readonly ReviewWord[];
};

const WordBack = ({
  word,
  phonetic,
  meaning,
}: {
  word: string;
  phonetic: string;
  meaning?: string;
}) => (
  <span className="flex flex-col items-center gap-2">
    <span className="text-xl font-black leading-tight">{word}</span>
    {phonetic && <Phonetics>{phonetic}</Phonetics>}
    {meaning && (
      <span className="text-sm font-semibold leading-6 text-slate-600">
        {meaning}
      </span>
    )}
  </span>
);

export function VocabularyReview({ words }: VocabularyReviewProps) {
  const wordsSignature = JSON.stringify(words);
  const [cards, setCards] = useState<FlipCardItem[]>([]);
  const [resetKey, setResetKey] = useState(0);

  useEffect(() => {
    let active = true;

    Promise.all(
      words.map(async (item): Promise<FlipCardItem> => {
        const entry = await loadDictionaryWord(item.word);
        const image = item.src
          ? { src: item.src, alt: item.alt }
          : dictionaryImages(entry)[item.img ?? 0];
        const phonetic = item.phonetic ?? entry?.phonetics ?? "";
        const meaning =
          entry?.enDefinition ?? `Review the meaning of “${item.word}”.`;

        return {
          id: item.word,
          frontImg: image?.src
            ? item.src
              ? image.src
              : dictionary(image.src)
            : undefined,
          frontAlt: image?.alt ?? item.word,
          frontContent: image?.src ? undefined : meaning,
          backContent: (
            <WordBack
              word={item.word}
              phonetic={phonetic}
              meaning={image?.src ? meaning : undefined}
            />
          ),
        };
      }),
    ).then((nextCards) => {
      if (active) setCards(nextCards);
    });

    return () => {
      active = false;
    };
  }, [wordsSignature]);

  const shuffleCards = () => {
    setCards((current) => shuffle(current));
    setResetKey((current) => current + 1);
  };

  return (
    <div>
      <div className="mb-4 flex items-center justify-between gap-4">
        <div>
          <h3 className="font-black">Recall the word from the picture.</h3>
          <p className="text-sm text-slate-500">
            Look at the picture, then flip the card to check the word,
            pronunciation, and meaning.
          </p>
        </div>
        <Button
          ariaLabel="Shuffle vocabulary cards"
          icon={<Shuffle />}
          onClick={shuffleCards}
          className="shrink-0"
        />
      </div>

      <FlipCards cards={cards} resetKey={resetKey} />
    </div>
  );
}
