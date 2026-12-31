import { useRef } from "react";

import { Audio } from "@/components/ui/Audio";
import { InlineRichContent } from "@/components/content/InlineRichContent";
import { useSession } from "@/hooks/useSession";
import type { ContentValue, RichContent } from "@/helpers/content";
import { requestDictionarySearch } from "@/utils/dictionary-search";
import { loadDictionaryWord } from "@/utils/loadDictionaryWord";
import {
  chunkTtsFolder,
  chunkTtsKind,
  dictionaryTtsFolder,
  ttsAudioName,
  ttsAudioUrl,
} from "@/utils/tts-audio-url";

type AudioChunkText = string | RichContent;

type AudioChunk =
  | string
  | {
      text: AudioChunkText;
      kind?: "word" | "linking";
    };

type AudioChunksProps = {
  chunks: readonly AudioChunk[];
  className?: string;
};

const plainText = (value: ContentValue): string => {
  if (typeof value === "string") return value;
  if (value.parts) return value.parts.map(plainText).join("");
  return value.part ?? "";
};

const chunkPlainText = (value: AudioChunkText) =>
  typeof value === "string" ? value : value.map(plainText).join("");

/** Tira pontuação e aspas das pontas, sem mexer nas letras nem no miolo. */
const stripEdgePunctuation = (value: string) =>
  value
    .trim()
    .replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, "");

/**
 * Palavra isolada (sem pontuação nas pontas e em minúsculas) para reaproveitar
 * o MP3 do dicionário; `null` para frases como “at the airport”.
 */
const chunkWord = (value: string) => {
  const word = stripEdgePunctuation(value);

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
  const dictionaryRequestRef = useRef(0);
  const items = chunks
    .map((chunk) =>
      typeof chunk === "string"
        ? { value: chunk, text: chunk }
        : { value: chunk.text, text: chunkPlainText(chunk.text), kind: chunk.kind },
    )
    .filter((chunk) => chunk.text.trim());

  if (items.length === 0) return null;

  const openWordMeaning = (word: string) => {
    const requestId = dictionaryRequestRef.current + 1;
    dictionaryRequestRef.current = requestId;
    void loadDictionaryWord(word)
      .then((entry) => {
        if (!entry || requestId !== dictionaryRequestRef.current) return;
        requestDictionarySearch(word);
      })
      .catch(() => {});
  };

  return (
    <div className={`flex flex-wrap items-center gap-2 ${className}`}>
      {items.map((chunk, index) => {
        const value = chunk.value;
        const text = chunk.text.trim();
        const word = chunkWord(text);
        // Só a palavra é falada: vírgulas, aspas, apóstrofos e travessões nas
        // pontas ficam de fora do áudio, do fallback e da busca no dicionário.
        const spoken = stripEdgePunctuation(text) || text;
        // Palavra isolada é uma entrada normal do dicionário (sintetizada sob
        // demanda em `dictionary/{letra}`); só frases com duas ou mais palavras
        // ficam na pasta manual `dictionary/chunks`.
        const folder = word
          ? dictionaryTtsFolder(word)
          : chunkTtsFolder(spoken);
        const meaning = word ?? spoken;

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
            fallbackText={spoken}
            speechLang="en-US"
            ariaLabel={
              chunk.kind === "linking"
                ? `Play linking sound: ${spoken}`
                : `Play ${spoken}`
            }
            onActivate={
              chunk.kind !== "linking"
                ? () => openWordMeaning(meaning)
                : undefined
            }
            wrapperClassName="h-10! w-auto! min-w-0! [&>span]:px-3! [&>span]:py-0!"
          >
            {typeof value === "string" ? (
              <span className="font-normal">{value}</span>
            ) : (
              <span className="font-normal">
                <InlineRichContent value={value} />
              </span>
            )}
          </Audio>
        );
      })}
    </div>
  );
}
