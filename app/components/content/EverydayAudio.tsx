import { useState } from "react";
import { Rabbit, Turtle } from "lucide-react";

import { Audio } from "@/components/ui/Audio";
import { Button } from "@/components/ui/Button";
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
  const [slow, setSlow] = useState(false);
  const speed = slow ? "slow" : "fast";
  const src = `${audioRoot}/${unit}/${accent}-${speed}/${String(index + 1).padStart(2, "0")}.mp3`;

  return (
    <div className="flex w-full items-center gap-2">
      <Audio
        key={src}
        asButton
        src={src}
        fallbackText={sentence}
        speechLang={accent === "us" ? "en-US" : "en-GB"}
        ariaLabel={`Play ${sentence}`}
        wrapperClassName="min-w-0 flex-1"
        speechRate={slow ? 0.75 : 1}
      />
      <Button
        pressed={slow}
        ariaLabel={`Playback speed: ${slow ? "slow" : "normal"}. Click to switch to ${slow ? "normal" : "slow"}.`}
        icon={slow ? <Turtle /> : <Rabbit />}
        onClick={() => setSlow((current) => !current)}
      />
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
    <div className="mb-4 rounded-xl bg-(--background) p-3" aria-label="Áudio completo da aula">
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
