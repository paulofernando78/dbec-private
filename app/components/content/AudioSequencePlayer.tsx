import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

import { Button } from "@/components/ui/Button";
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

  const sentenceNav = (
    <nav
      aria-label="Sentence navigation"
      className="mb-2 grid grid-cols-[auto_1fr_auto] items-center gap-3"
    >
      <Button
        ariaLabel="Previous sentence"
        icon={<ChevronLeft />}
        onClick={() => goToSentence(sentenceIndex - 1)}
        disabled={sentenceIndex === 0}
      />
      <p aria-live="polite" className="text-center text-sm font-bold">
        Sentence {sentenceIndex + 1} of {sentences.length}
      </p>
      <Button
        ariaLabel="Next sentence"
        icon={<ChevronRight />}
        onClick={() => goToSentence(sentenceIndex + 1)}
        disabled={sentenceIndex === sentences.length - 1}
      />
    </nav>
  );

  return (
    <White className={`mt-3 ${className}`}>
      <span className="block mb-4 font-bold">Sentence by sentence</span>
      {sentenceNav}
      {segments.length > 0 && (
        <div className="mb-2">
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
      )}
      <StopsPlayer
        key={sentence.audio}
        media={{ kind: "audio", src: sentence.audio }}
        stops={stops}
        stopLabel={stopLabel}
        showStopNumber={false}
        showPlaybackRate={false}
        pauseOnStop={segments.length > 0}
        placement="below"
        renderCompanion={({ activeIndex, goToStop }) => (
          <div>
            <Surface
              key={sentence.audio}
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
                      <button
                        key={`${segment.text}-${index}`}
                        type="button"
                        onClick={() => goToStop(index)}
                        aria-label={
                          segment.kind === "linking"
                            ? `Play linking sound: ${segment.text}`
                            : `Play ${segment.text}`
                        }
                        className={`inline-flex items-center gap-1.5 rounded-lg border border-dashed px-2 py-0.5 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 ${
                          isActive
                            ? "border-yellow-500 bg-yellow-50 font-bold dark:bg-yellow-950/30"
                            : "border-yellow-400 hover:border-yellow-500 hover:bg-yellow-50 dark:hover:bg-yellow-950/20"
                        } ${
                          segment.kind === "linking"
                            ? "underline decoration-blue-400 decoration-dotted decoration-2 underline-offset-4"
                            : ""
                        }`}
                      >
                        <span
                          className={`grid size-4 shrink-0 place-items-center rounded-full text-[10px] font-bold leading-none shadow-sm ring-1 transition-colors ${
                            isActive
                              ? "bg-yellow-500 text-white ring-yellow-500"
                              : "bg-(--surface) text-yellow-800 ring-yellow-400"
                          }`}
                        >
                          {index + 1}
                        </span>
                        <span>
                          {segment.text}
                          {phonetics ? (
                            <>
                              {" "}
                              <span className="text-sm">
                                <Phonetics>{phonetics}</Phonetics>
                              </span>
                            </>
                          ) : null}
                        </span>
                      </button>
                    );
                  })}
                </div>
              ) : (
                sentence.text
              )}
            </Surface>
          </div>
        )}
      />
    </White>
  );
}
