import { Rabbit, Turtle } from "lucide-react";

import { Audio } from "@/components/ui/Audio";
import { AudioPlayer } from "@/components/ui/AudioPlayer";

// O áudio curado das lições vive em local-media/R2 e é servido em /media, sem
// sessão nem TTS. Quando o MP3 ainda não existe, o player cai na voz do
// navegador. Cada unidade recebe a pasta completa (secção / subsecção / unidade).
const audioRoot = "/media/audio/learn/specific-purposes/everyday-activities";

// As URLs de /media são imutáveis no CDN: suba a versão ao substituir um MP3
// mantendo o mesmo nome de ficheiro.
const audioVersion = 1;

const audioUrl = (path: string) => `${audioRoot}/${path}?v=${audioVersion}`;

/** URL do MP3 curado de um passo (`fast/01.mp3` ou `slow/01.mp3`). */
export const everydayStepAudioUrl = (
  folder: string,
  index: number,
  speed: "fast" | "slow" = "fast",
) =>
  audioUrl(
    `${folder}/${speed}/${String(index + 1).padStart(2, "0")}.mp3`,
  );

type EverydayStepAudioProps = {
  /** Caminho dentro de everyday-activities, ex.: `unit-1-starting-the-day/1-1-getting-up/lesson-1-1-1-waking-up`. */
  folder: string;
  index: number;
  sentence: string;
};

export function EverydayStepAudio({
  folder,
  index,
  sentence,
}: EverydayStepAudioProps) {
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
              // O botão lento toca o MP3 gravado em `slow/`; só quando ele não
              // existe o player cai na voz do navegador, e aí fala a 0,75×.
              src={everydayStepAudioUrl(folder, index, speed)}
              fallbackText={sentence}
              speechLang="en-US"
              ariaLabel={`Play ${speed}: ${sentence}`}
              wrapperClassName="min-w-0 flex-1"
              speechRate={isSlow ? 0.75 : 1}
            />
          </div>
        );
      })}
    </div>
  );
}

export function EverydayFullAudio({
  folder,
  sentences,
  id,
}: {
  /** Caminho dentro de everyday-activities, ex.: `unit-1-starting-the-day/1-1-getting-up/lesson-1-1-1-waking-up`. */
  folder: string;
  sentences: string[];
  id?: string;
}) {
  const text = sentences.join(" ");
  const src = audioUrl(`${folder}/audio.mp3`);

  return (
    <div id={id} className="mb-4 scroll-mt-4" aria-label="Áudio completo da aula">
      <AudioPlayer
        src={src}
        fallbackText={text}
        ariaLabel="Play full lesson audio"
        background="background"
        withBottomMargin={false}
      />
    </div>
  );
}
