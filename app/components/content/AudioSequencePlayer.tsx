import { useState } from "react";

import { AudioChunks } from "@/components/content/AudioChunks";
import { InlineRichContent } from "@/components/content/InlineRichContent";
import { StepSentence } from "@/components/content/StepSentence";
import { StopsPlayer } from "@/components/ui/StopsPlayer";
import { White } from "@/components/ui/Surface";
import type { AudiobookSentence } from "@/data/skills/listening/audiobooks/index";
import { portuguese } from "@/helpers/content";

type AudioSequencePlayerProps = {
  sentences: readonly AudiobookSentence[];
  /** Livros do STARTER: título “Connected Speech” na coleção manual. */
  connectedSpeech?: boolean;
  className?: string;
};

/**
 * Navega entre as frases como um slide. O primeiro bloco mostra o player e,
 * logo abaixo, as palavras clicáveis; os linking sounds, quando existem,
 * ficam no bloco seguinte e a tradução no último bloco. Não há player
 * lento/tartaruga.
 */
export function AudioSequencePlayer({
  sentences,
  connectedSpeech = false,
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
      .map((segment) => ({
        text: segment.text,
        kind: "linking" as const,
        audio: segment.audio,
      })),
    ...(sentence.linkingSounds ?? []).map((sound) => ({
      text: sound.text,
      kind: "linking" as const,
      audio: sound.audio,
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
      <White>
        <div className="grid gap-4">
          <StopsPlayer
            key={`fast-${fastAudio}`}
            media={{ kind: "audio", src: fastAudio }}
            stopLabel="sentence"
            showStopControls={false}
            showStopNumber={false}
            showPlaybackRate={false}
            placement="none"
          />
          <div className="rounded-lg! text-lg leading-8">
            {words.length > 0 ? (
              <AudioChunks
                key={sentence.text}
                chunks={words.map((segment) => ({
                  text: segment.text,
                  kind: segment.kind,
                }))}
              />
            ) : (
              sentence.text
            )}
          </div>
        </div>
      </White>
      {linkingSounds.length > 0 && (
        <White>
          <h3 className="mb-3 text-base font-black uppercase">
            {connectedSpeech ? "Connected Speech" : "Linking Sounds"}
          </h3>
          <AudioChunks
            key={`linking-${sentence.text}`}
            chunks={linkingSounds}
            connectedSpeech={connectedSpeech}
          />
        </White>
      )}
      {sentence.translation && (
        <White>
          <p lang="pt-BR" className="text-lg font-normal leading-8">
            <InlineRichContent value={[portuguese(sentence.translation)]} />
          </p>
        </White>
      )}
    </div>
  );
}
