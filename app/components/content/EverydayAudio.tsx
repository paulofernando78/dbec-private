import { Rabbit, Turtle } from "lucide-react";

import { Audio } from "@/components/ui/Audio";
import { useSession } from "@/hooks/useSession";
import { ttsAudioUrl } from "@/utils/tts-audio-url";

// O TTS do servidor grava em audio/learn/specific-purposes/everyday-activities,
// então a pasta precisa espelhar essa navegação, não a URL pública /media.
const audioRoot =
  "learn/specific-purposes/everyday-activities/1.starting-the-day";

type EverydayStepAudioProps = {
  unit: string;
  index: number;
  sentence: string;
};

export function EverydayStepAudio({
  unit,
  index,
  sentence,
}: EverydayStepAudioProps) {
  const session = useSession();
  const folder = `${audioRoot}/${unit}/fast`;
  const name = String(index + 1).padStart(2, "0");
  // O endpoint serve o MP3 curado quando ele existe em local-media/R2; quando
  // falta, sintetiza a frase e grava no mesmo caminho.
  const src = session
    ? ttsAudioUrl(sentence, { folder, name, kind: "example" })
    : "";

  return (
    <div className="flex w-full flex-col gap-2">
      {(["fast", "slow"] as const).map((speed) => {
        const isSlow = speed === "slow";
        const Icon = isSlow ? Turtle : Rabbit;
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
              speechLang="en-US"
              ariaLabel={`Play ${speed}: ${sentence}`}
              wrapperClassName="min-w-0 flex-1"
              // O áudio é gerado no ritmo natural e o botão lento reproduz a
              // 0,75×, preservando o tom.
              speechRate={isSlow ? 0.75 : 1}
              initialPlaybackRate={isSlow ? 0.75 : 1}
            />
          </div>
        );
      })}
    </div>
  );
}

export function EverydayFullAudio({
  unit,
  sentences,
}: {
  unit: string;
  sentences: string[];
}) {
  const session = useSession();
  const folder = `${audioRoot}/${unit}`;
  const text = sentences.join(" ");
  const src = session
    ? ttsAudioUrl(text, { folder, name: "audio", kind: "example" })
    : "";

  return (
    <div
      className="mb-4 rounded-xl bg-(--background) p-3"
      aria-label="Áudio completo da aula"
    >
      <Audio
        key={unit}
        showPlayerControls
        src={src}
        fallbackText={text}
        speechLang="en-US"
        ariaLabel="Play full lesson audio"
      />
    </div>
  );
}
