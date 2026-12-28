import { useState } from "react";
import { Rabbit, Turtle } from "lucide-react";

import { Button } from "@/components/ui/Button";
import { StepSentence } from "@/components/content/StepSentence";
import { StopsPlayer } from "@/components/ui/StopsPlayer";
import { Surface, White } from "@/components/ui/Surface";
import type { AudiobookSentence } from "@/data/skills/listening/audiobooks/index";

type AudioSequencePlayerProps = {
  sentences: readonly AudiobookSentence[];
  /** Nome usado nos rótulos dos stops: "word", "segment", "line"... */
  stopLabel?: string;
  className?: string;
};

/**
 * Toca uma sequência de frases como um slide: o player fica em cima e apenas
 * a frase atual aparece embaixo. Dentro da frase, os stops do StopsPlayer
 * destacam e repetem palavras ou grupos de linking sounds. Os tempos vêm de
 * `sentence.segments`; o próximo início encerra o segmento anterior.
 */
export function AudioSequencePlayer({
  sentences,
  stopLabel = "segment",
  className = "",
}: AudioSequencePlayerProps) {
  const [sentenceIndex, setSentenceIndex] = useState(0);
  const sentence = sentences[sentenceIndex];

  if (!sentence) return null;

  const sentenceAudio = sentence.slowAudio ?? sentence.audio;
  const fastAudio = sentence.audio;
  const segments = sentence.segments ?? [];
  // Cada segmento começa no seu `start` e termina no `start` do próximo (ou no fim do MP3). Declaramos o trecho de repetição explicitamente: sem isso o botão de repetir tocaria o segmento anterior ao que está ativo. O primeiro começa em 0 para já ficar destacado assim que o áudio inicia.
  const stops = segments.map((segment, index) => {
    const start = index === 0 ? 0 : segment.start;

    return {
      time: start,
      label: segment.text,
      replayStart: start,
      replayEnd: segments[index + 1]?.start,
    };
  });
  const goToSentence = (index: number) => {
    if (index < 0 || index >= sentences.length) return;
    setSentenceIndex(index);
  };

  return (
    <div className={className}>
      <StepSentence
        items={sentences.map((_, index) => ({
          id: String(index),
          label: `Sentence ${index + 1}`,
        }))}
        currentIndex={sentenceIndex}
        onSelect={(id) => goToSentence(Number(id))}
        activeClassName="text-orange-700 [text-shadow:0_0_8px_rgba(234,88,12,0.55)]"
        className="mb-4"
      />
      <White className="mb-4">
        <StopsPlayer
          key={sentenceAudio}
          media={{ kind: "audio", src: sentenceAudio }}
          stops={stops}
          stopLabel={stopLabel}
          preload="auto"
          beforePlay={
            <span
              aria-hidden="true"
              className="flex size-10 shrink-0 items-center justify-center rounded-full bg-(--surface) text-slate-500"
            >
              <Turtle className="size-5" />
            </span>
          }
          showReplay={false}
          showStopControls={false}
          showStopNumber={false}
          showWaveform
          showPlaybackRate={false}
          pauseOnStop={segments.length > 0}
          pauseOnStopAfterJump
          placement="below"
          renderCompanion={({ activeIndex, goToStop }) => (
            <>
              <hr className="mt-2 mb-4 text-gray-300" />
              <div className="rounded-lg! text-lg leading-8">
                {segments.length > 0 ? (
                  <div className="flex flex-wrap items-center gap-2">
                    {segments.map((segment, index) => {
                      const isActive = index === activeIndex;

                      return (
                        <Button
                          key={`${segment.text}-${index}`}
                          ariaLabel={
                            segment.kind === "linking"
                              ? `Play linking sound: ${segment.text}`
                              : `Play ${segment.text}`
                          }
                          onClick={() => goToStop(index)}
                          icon={
                            <span
                              className={`grid size-4 shrink-0 place-items-center rounded-full text-[10px] font-bold leading-none shadow-sm ring-1 transition-colors ${
                                isActive
                                  ? "bg-slate-500 text-white ring-slate-500"
                                  : "bg-white text-slate-700 ring-slate-300"
                              }`}
                            >
                              {index + 1}
                            </span>
                          }
                          className={`h-10! w-auto! min-w-0! [&>span]:px-3! [&>span]:py-0! ${
                            isActive ? "text-slate-900!" : ""
                          } ${
                            segment.kind === "linking"
                              ? "underline decoration-blue-400 decoration-dotted decoration-2 underline-offset-4"
                              : ""
                          }`}
                        >
                          <span className="font-normal">{segment.text}</span>
                        </Button>
                      );
                    })}
                  </div>
                ) : (
                  sentence.text
                )}
              </div>
            </>
          )}
        />
      </White>
      <White>
        <StopsPlayer
          key={`fast-${fastAudio}`}
          media={{ kind: "audio", src: fastAudio }}
          stopLabel="sentence"
          beforePlay={
            <span
              aria-hidden="true"
              className="flex size-10 shrink-0 items-center justify-center rounded-full bg-(--surface) text-slate-500"
            >
              <Rabbit className="size-5" />
            </span>
          }
          showStopControls={false}
          showStopNumber={false}
          showPlaybackRate={false}
          placement="none"
        />
      </White>
    </div>
  );
}
