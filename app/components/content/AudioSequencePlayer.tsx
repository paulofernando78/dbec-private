import { useState } from "react";

import { AudioChunks } from "@/components/content/AudioChunks";
import { InlineRichContent } from "@/components/content/InlineRichContent";
import { StepSentence } from "@/components/content/StepSentence";
import { StopsPlayer } from "@/components/ui/StopsPlayer";
import { White } from "@/components/ui/Surface";
import type {
  AudiobookLinkingSound,
  AudiobookSentence,
  AudiobookSentenceSegment,
} from "@/data/skills/listening/audiobooks/index";
import {
  portuguese,
  type ContentValue,
  type RichContent,
} from "@/helpers/content";

type AudioSequencePlayerProps = {
  sentences: readonly AudiobookSentence[];
  className?: string;
};

const tokenText = (value: ContentValue): string => {
  if (typeof value === "string") return value;
  if (value.parts) return value.parts.map(tokenText).join("");
  return value.part ?? "";
};

const linkingSoundText = (sound: AudiobookLinkingSound) =>
  typeof sound.words === "string"
    ? sound.words
    : sound.words.map(tokenText).join("");

/** Junta as palavras da frase trocando cada linking sound pelo seu texto rico. */
const sentenceWithLinkingSounds = (
  segments: readonly AudiobookSentenceSegment[],
  linkingSounds: readonly AudiobookLinkingSound[],
): RichContent => {
  const words = segments
    .filter((segment) => segment.kind !== "linking")
    .map((segment) => segment.word);
  const units: ContentValue[][] = [];
  let index = 0;

  while (index < words.length) {
    const sound = linkingSounds.find((candidate) => {
      const target = linkingSoundText(candidate).trim().split(/\s+/);
      return (
        target.length > 0 &&
        target.every(
          (word, offset) => words[index + offset]?.trim() === word,
        )
      );
    });

    if (sound) {
      const rich =
        typeof sound.words === "string" ? [sound.words] : [...sound.words];
      units.push(rich);
      index += linkingSoundText(sound).trim().split(/\s+/).length;
    } else {
      units.push([words[index]]);
      index += 1;
    }
  }

  return units.flatMap((unit, unitIndex) =>
    unitIndex === 0 ? unit : [" ", ...unit],
  );
};

/**
 * Navega entre as frases como um slide. O primeiro bloco mostra apenas as
 * palavras clicáveis; o segundo mostra apenas os linking sounds; o player e a
 * tradução ficam nos seus próprios blocos. Não há player lento/tartaruga.
 */
export function AudioSequencePlayer({
  sentences,
  className = "",
}: AudioSequencePlayerProps) {
  const [sentenceIndex, setSentenceIndex] = useState(0);
  const sentence = sentences[sentenceIndex];

  if (!sentence) return null;

  const fastAudio = sentence.audio;
  const segments = sentence.segments ?? [];
  const words = segments.filter((segment) => segment.kind !== "linking");
  const linkingSounds = [
    ...segments
      .filter((segment) => segment.kind === "linking")
      .map((segment) => ({ text: segment.word, kind: "linking" as const })),
    ...(sentence.linkingSounds ?? []).map((sound) => ({
      text: sound.words,
      kind: "linking" as const,
    })),
  ];
  const goToSentence = (index: number) => {
    if (index < 0 || index >= sentences.length) return;
    setSentenceIndex(index);
  };

  return (
    <div className={`grid min-w-0 grid-cols-1 gap-4 ${className}`}>
      <StepSentence
        items={sentences.map((_, index) => ({
          id: String(index),
          label: `Sentence ${index + 1}`,
        }))}
        currentIndex={sentenceIndex}
        onSelect={(id) => goToSentence(Number(id))}
        activeClassName="text-orange-700 [text-shadow:0_0_8px_rgba(234,88,12,0.55)]"
      />
      <White id="sentence-words" className="scroll-mt-20">
        <h4 className="mb-4 text-base font-black uppercase">Words</h4>
        <div className="rounded-lg! text-lg leading-8">
          {words.length > 0 ? (
            <AudioChunks
              key={sentence.text}
              chunks={words.map((segment) => ({
                text: segment.word,
                kind: segment.kind,
              }))}
            />
          ) : (
            sentence.text
          )}
        </div>
      </White>
      {linkingSounds.length > 0 && (
        <White id="sentence-linking-sounds" className="scroll-mt-20">
          <h4 className="mb-4 text-base font-black uppercase">
            Linking Sounds
          </h4>
          <AudioChunks
            key={`linking-${sentence.text}`}
            chunks={linkingSounds}
          />
        </White>
      )}
      <White id="sentence-listen" className="scroll-mt-20">
        <h4 className="mb-4 text-base font-black uppercase">Listen</h4>
        <div className="grid gap-3">
          <StopsPlayer
            key={`fast-${fastAudio}`}
            media={{ kind: "audio", src: fastAudio }}
            stopLabel="sentence"
            showStopControls={false}
            showStopNumber={false}
            showPlaybackRate={false}
            placement="none"
          />
          <div>
            {linkingSounds.length > 0 && (
              <p className="text-lg font-normal leading-8">
                <InlineRichContent
                  value={
                    sentence.linkingSounds && words.length > 0
                      ? sentenceWithLinkingSounds(
                          words,
                          sentence.linkingSounds,
                        )
                      : sentence.text
                  }
                />
              </p>
            )}
            {sentence.translation && (
              <p lang="pt-BR" className="text-lg font-normal leading-8">
                <InlineRichContent value={[portuguese(sentence.translation)]} />
              </p>
            )}
          </div>
        </div>
      </White>
    </div>
  );
}
