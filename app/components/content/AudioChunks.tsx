import { Audio } from "@/components/ui/Audio";
import { useSession } from "@/hooks/useSession";
import {
  chunkTtsFolder,
  chunkTtsKind,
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
  showNumbers?: boolean;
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
 * palavras isoladas usam o MP3 do dicionário quando existir (ou são gravadas
 * nele); frases combinadas vão para `dictionary/chunks/{letra}`. Quando o MP3
 * ainda não existe ou a sessão não permite TTS, o navegador fala o trecho.
 */
export function AudioChunks({
  chunks,
  className = "",
  showNumbers = true,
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
        const nextChunk = items[index + 1]?.text.trim();
        // “get a” (/ə/, não a letra A) e “the” (/ðə/ ou /ði/ conforme a próxima
        // palavra) usam o próximo chunk como contexto, sem falá-lo.
        const nextText =
          nextChunk && /\b(?:a|the)[^\p{L}\p{N}]*$/iu.test(text)
            ? nextChunk
            : undefined;

        return (
          <Audio
            key={`${text}-${index}`}
            src={
              session
                ? ttsAudioUrl(spoken, {
                    folder: chunkTtsFolder(spoken),
                    name: ttsAudioName(spoken),
                    kind: chunkTtsKind(spoken),
                    reuseDictionary: Boolean(word),
                    nextText,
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
            showIcon={false}
            wrapperClassName={`h-10! w-auto! min-w-0! [&>span]:px-3! [&>span]:py-0! ${
              chunk.kind === "linking"
                ? "underline decoration-blue-400 decoration-dotted decoration-2 underline-offset-4"
                : ""
            }`}
          >
            {showNumbers && (
              <span className="grid size-4 shrink-0 place-items-center rounded-full bg-white text-[10px] font-bold leading-none text-slate-700 shadow-sm ring-1 ring-slate-300">
                {index + 1}
              </span>
            )}
            <span className="font-normal">{text}</span>
          </Audio>
        );
      })}
    </div>
  );
}
