import { Audio } from "@/components/ui/Audio";
import { useSession } from "@/hooks/useSession";
import {
  chunkTtsFolder,
  chunkTtsKind,
  dictionaryTtsFolder,
  ttsAudioName,
  ttsAudioUrl,
} from "@/utils/tts-audio-url";

type AudioChunk =
  | string
  | {
      text: string;
      kind?: "word" | "linking";
    };

type AudioChunksProps = {
  chunks: readonly AudioChunk[];
  className?: string;
};

/**
 * Palavra isolada (sem pontuação nas pontas e em minúsculas) para reaproveitar
 * o MP3 do dicionário; `null` para frases como “at the airport”.
 */
const chunkWord = (value: string) => {
  const word = value
    .trim()
    .replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, "");

  if (!word || /\s/.test(word)) return null;
  return word.toLowerCase();
};

/**
 * Chunks clicáveis de uma frase ou texto. Cada botão toca só aquele trecho:
 * palavras isoladas são verbetes normais do dicionário (reaproveitam o MP3
 * existente ou são sintetizadas nele); frases com duas ou mais palavras vão
 * para a pasta manual `dictionary/chunks/{letra}`. Quando o MP3 da frase ainda
 * não existe ou a sessão não permite TTS, o navegador fala o trecho.
 */
export function AudioChunks({
  chunks,
  className = "",
}: AudioChunksProps) {
  const session = useSession();
  const items = chunks
    .map((chunk) =>
      typeof chunk === "string"
        ? { text: chunk }
        : { text: chunk.text, kind: chunk.kind },
    )
    .filter((chunk) => chunk.text.trim());

  if (items.length === 0) return null;

  return (
    <div className={`flex flex-wrap items-center gap-2 ${className}`}>
      {items.map((chunk, index) => {
        const text = chunk.text.trim();
        const word = chunkWord(text);
        const spoken = word ?? text;
        // Palavra isolada é uma entrada normal do dicionário (sintetizada sob
        // demanda em `dictionary/{letra}`); só frases com duas ou mais palavras
        // ficam na pasta manual `dictionary/chunks`.
        const folder = word
          ? dictionaryTtsFolder(word)
          : chunkTtsFolder(spoken);

        return (
          <Audio
            key={`${text}-${index}`}
            src={
              session
                ? ttsAudioUrl(spoken, {
                    folder,
                    name: ttsAudioName(spoken),
                    kind: chunkTtsKind(spoken),
                  })
                : ""
            }
            fallbackText={text}
            speechLang="en-US"
            ariaLabel={
              chunk.kind === "linking"
                ? `Play linking sound: ${text}`
                : `Play ${text}`
            }
            wrapperClassName={`h-10! w-auto! min-w-0! [&>span]:px-3! [&>span]:py-0! ${
              chunk.kind === "linking"
                ? "underline decoration-blue-400 decoration-dotted decoration-2 underline-offset-4"
                : ""
            }`}
          >
            <span className="font-normal">{text}</span>
          </Audio>
        );
      })}
    </div>
  );
}
