import { useEffect, useState } from "react";

import { Button } from "@/components/ui/Button";
import { StepSentence } from "@/components/content/StepSentence";
import { StopsPlayer } from "@/components/ui/StopsPlayer";
import { Surface, White } from "@/components/ui/Surface";
import { Phonetics } from "@/components/content/Phonetics";
import { loadDictionaryPhonetics } from "@/utils/loadDictionaryWord";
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
  const [direction, setDirection] = useState<"next" | "previous">("next");
  const [dictionaryPhonetics, setDictionaryPhonetics] = useState<
    Record<string, string>
  >({});
  const sentence = sentences[sentenceIndex];

  useEffect(() => {
    if (!sentence) return;

    let active = true;
    const words = [
      ...new Set((sentence.segments ?? []).map((segment) => segment.text)),
    ];
    setDictionaryPhonetics({});
    if (words.length === 0) return;

    void Promise.all(
      words.map(
        async (word) =>
          [word, await loadDictionaryPhonetics(word)] as const,
      ),
    ).then((entries) => {
      if (!active) return;
      const next: Record<string, string> = {};
      for (const [word, phonetics] of entries) {
        if (phonetics) next[word] = phonetics;
      }
      setDictionaryPhonetics(next);
    });

    return () => {
      active = false;
    };
  }, [sentence]);

  if (!sentence) return null;

  const sentenceAudio = sentence.sentenceBySentenceAudio ?? sentence.audio;
  const segments = sentence.segments ?? [];
  // Cada segmento começa no seu `start` e termina no `start` do próximo (ou no
  // fim do MP3). Declaramos o trecho de repetição explicitamente: sem isso o
  // botão de repetir tocaria o segmento anterior ao que está ativo.
  // O primeiro começa em 0 para já ficar destacado assim que o áudio inicia.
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
    setDirection(index >= sentenceIndex ? "next" : "previous");
    setSentenceIndex(index);
  };

  return (
    <White className={`mt-3 ${className}`}>
      <span className="block mb-4 font-bold">Sentence by sentence</span>
      <StepSentence
        items={sentences.map((_, index) => ({
          id: String(index),
          label: `Sentence ${index + 1}`,
        }))}
        currentIndex={sentenceIndex}
        onSelect={(id) => goToSentence(Number(id))}
        className="mb-2"
      />
      <StopsPlayer
        key={sentenceAudio}
        media={{ kind: "audio", src: sentenceAudio }}
        stops={stops}
        stopLabel={stopLabel}
        preload="auto"
        showPlayPause={false}
        showReplay={false}
        showStopControls={false}
        showStopNumber={false}
        showWaveform
        showPlaybackRate={false}
        pauseOnStop={segments.length > 0}
        placement="below"
        renderCompanion={({ activeIndex, goToStop }) => (
          <div>
            <Surface
              key={sentenceAudio}
              className={`min-h-24 rounded-lg! text-lg leading-8 ${
                direction === "next"
                  ? "sentence-slide-next"
                  : "sentence-slide-previous"
              }`}
            >
              {segments.length > 0 ? (
                <div className="flex flex-wrap items-center gap-2">
                  {segments.map((segment, index) => {
                    const isActive = index === activeIndex;
                    const phonetics = isActive
                      ? dictionaryPhonetics[segment.text] || segment.phonetics
                      : undefined;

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
                        <span>
                          {segment.text}
                          {phonetics ? (
                            <>
                              {" "}
                              <span className="text-sm font-normal">
                                <Phonetics>{phonetics}</Phonetics>
                              </span>
                            </>
                          ) : null}
                        </span>
                      </Button>
                    );
                  })}
                </div>
              ) : (
                sentence.text
              )}
            </Surface>
          </div>
        )}
        className="border border-gray-300 rounded-xl my-5 p-4"
      />
      <div className="mt-2">
        <StopsPlayer
          key={`whole-${sentence.audio}`}
          media={{ kind: "audio", src: sentence.audio }}
          stopLabel="sentence"
          showStopControls={false}
          showStopNumber={false}
          showPlaybackRate={false}
          placement="none"
        />
      </div>
    </White>
  );
}
