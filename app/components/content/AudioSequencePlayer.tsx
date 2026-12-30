import { useState } from "react";
import { Languages } from "lucide-react";

import { AudioChunks } from "@/components/content/AudioChunks";
import { InlineRichContent } from "@/components/content/InlineRichContent";
import { StepSentence } from "@/components/content/StepSentence";
import { IconBadge } from "@/components/ui/IconBadge";
import { StopsPlayer } from "@/components/ui/StopsPlayer";
import { White } from "@/components/ui/Surface";
import type { AudiobookSentence } from "@/data/skills/listening/audiobooks/index";
import { portuguese } from "@/helpers/content";

type AudioSequencePlayerProps = {
  sentences: readonly AudiobookSentence[];
  className?: string;
};

/**
 * Navega entre as frases como um slide. O MP3 natural da frase fica no player
 * acima dos chunks clicáveis (palavras isoladas do dicionário e frases de
 * `dictionary/chunks`). Não há player lento/tartaruga.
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
        <StopsPlayer
          key={`fast-${fastAudio}`}
          media={{ kind: "audio", src: fastAudio }}
          stopLabel="sentence"
          showStopControls={false}
          showStopNumber={false}
          showPlaybackRate={false}
          placement="none"
        />
      </White>
      <White>
        <div className="rounded-lg! text-lg leading-8">
          {segments.length > 0 ? (
            <AudioChunks key={sentence.text} chunks={segments} />
          ) : (
            sentence.text
          )}
        </div>
      </White>
      {sentence.translation && (
        <White>
          <div className="flex items-center gap-3">
            <IconBadge icon={Languages} />
            <p lang="pt-BR">
              <InlineRichContent value={[portuguese(sentence.translation)]} />
            </p>
          </div>
        </White>
      )}
    </div>
  );
}
