import { Rabbit, Turtle } from "lucide-react";

import { Audio } from "@/components/ui/Audio";
import type { EnglishVariant } from "@/components/ui/LanguageVariantControls";

const audioRoot = "/media/audio/learn/specific-purposes/everyday-activities";

type EverydayStepAudioProps = {
  unit: string;
  index: number;
  accent: EnglishVariant;
  sentence: string;
};

export function EverydayStepAudio({
  unit,
  index,
  accent,
  sentence,
}: EverydayStepAudioProps) {
  return (
    <div className="flex w-full flex-col gap-2">
      {(["fast", "slow"] as const).map((speed) => {
        const src = `${audioRoot}/${unit}/${accent}-${speed}/${String(index + 1).padStart(2, "0")}.mp3`;
        const Icon = speed === "fast" ? Rabbit : Turtle;
        return (
          <div key={speed} className="flex items-center gap-2">
            <span
              aria-hidden="true"
              className="flex size-10 shrink-0 items-center justify-center rounded-full bg-(--surface) text-slate-500"
            >
              <Icon className="size-5" />
            </span>
            <Audio
              asButton
              src={src}
              fallbackText={sentence}
              speechLang={accent === "us" ? "en-US" : "en-GB"}
              ariaLabel={`Play ${speed === "fast" ? "fast" : "slow"}: ${sentence}`}
              wrapperClassName="min-w-0 flex-1"
              speechRate={speed === "slow" ? 0.75 : 1}
            />
          </div>
        );
      })}
    </div>
  );
}

export function EverydayFullAudio({
  unit,
  accent,
  sentences,
}: {
  unit: string;
  accent: EnglishVariant;
  sentences: string[];
}) {
  const src = `${audioRoot}/${unit}/${unit}.mp3`;
  return (
    <div
      className="mb-4 rounded-xl bg-(--background) p-3"
      aria-label="Áudio completo da aula"
    >
      <Audio
        key={`${unit}-${accent}`}
        showPlayerControls
        src={accent === "us" ? src : `${audioRoot}/${unit}/uk/${unit}.mp3`}
        fallbackText={sentences.join(" ")}
        speechLang={accent === "us" ? "en-US" : "en-GB"}
        ariaLabel="Play full lesson audio"
      />
    </div>
  );
}
