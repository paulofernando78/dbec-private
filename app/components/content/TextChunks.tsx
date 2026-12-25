import { Audio } from "@/components/ui/Audio";
import { useSession } from "@/hooks/useSession";
import {
  chunkTtsFolder,
  chunkTtsKind,
  ttsAudioName,
  ttsAudioUrl,
} from "@/utils/tts-audio-url";

import { textChunks } from "../../../shared/text-chunks.mjs";

type TextChunksProps = {
  text: string;
  className?: string;
};

/**
 * Trechos clicáveis de um texto de audiobook: cada pedaço autorado entre aspas
 * retas vira um botão que fala só aquele trecho, com a síntese ElevenLabs do
 * dicionário. Não há MP3 nem tempo por trecho: o áudio é gerado na primeira
 * reprodução e depois sai do cache.
 *
 * Os botões correm em linha, como o texto da página, sem ícone, número ou
 * título: o texto aparece uma vez só, já dividido.
 */
export function TextChunks({ text, className = "" }: TextChunksProps) {
  const session = useSession();
  const chunks = textChunks(text) ?? [];

  if (chunks.length === 0) return null;

  return (
    <div className={`flex flex-wrap items-center gap-2 ${className}`}>
      {chunks.map((chunk, index) => (
        <Audio
          key={`${chunk}-${index}`}
          src={
            session
              ? ttsAudioUrl(chunk, {
                  folder: chunkTtsFolder(chunk),
                  name: ttsAudioName(chunk),
                  kind: chunkTtsKind(chunk),
                })
              : ""
          }
          fallbackText={chunk}
          speechLang="en-US"
          ariaLabel={`Play ${chunk}`}
          showIcon={false}
          wrapperClassName="h-10! w-auto! min-w-0! [&>span]:px-3! [&>span]:py-0!"
        >
          <span className="font-normal">{chunk}</span>
        </Audio>
      ))}
    </div>
  );
}
