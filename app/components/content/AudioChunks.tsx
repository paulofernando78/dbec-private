import { useRef } from "react";

import { Audio } from "@/components/ui/Audio";
import { InlineRichContent } from "@/components/content/InlineRichContent";
import { connectedSpeechAudioUrls } from "@/data/language/pronunciation/connected-speech-audio";
import { useSession } from "@/hooks/useSession";
import type { ContentValue, RichContent } from "@/helpers/content";
import { requestDictionarySearch } from "@/utils/dictionary-search";
import { loadDictionaryWord } from "@/utils/loadDictionaryWord";
import {
  connectedSpeechMediaUrl,
  dictionaryTtsMediaUrl,
} from "@/utils/tts-audio-url";

type AudioChunkText = string | RichContent;

type AudioChunk =
  | string
  | {
      text: AudioChunkText;
      kind?: "word" | "linking";
      /**
       * MP3s manuais do trecho, um por versão gravada. Cada versão vira um
       * botão próprio; sem eles, o trecho usa a coleção de falas conectadas.
       */
      audio?: readonly string[];
    };

type AudioChunksProps = {
  chunks: readonly AudioChunk[];
  /** Usa o rótulo “connected speech” nos linking sounds (livros do STARTER). */
  connectedSpeech?: boolean;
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
 * palavras isoladas usam o MP3 do dicionário (`dictionary/{letra}`), grupos de
 * linking sounds usam a coleção manual de falas conectadas
 * (`audio/language/pronunciation/connected-speech/{letra}`), uma entrada por
 * versão gravada, e frases usam essa mesma coleção. Nada é sintetizado sob
 * demanda: quando o MP3 não existe, o navegador fala o trecho.
 */
export function AudioChunks({
  chunks,
  connectedSpeech = false,
  className = "",
}: AudioChunksProps) {
  const session = useSession();
  const dictionaryRequestRef = useRef(0);
  const items = chunks
    .map((chunk) =>
      typeof chunk === "string"
        ? { value: chunk, text: chunk }
        : {
            value: chunk.text,
            text: chunkPlainText(chunk.text),
            kind: chunk.kind,
            audio: chunk.audio,
          },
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
        // Palavra isolada é um verbete normal do dicionário (`dictionary/{letra}`);
        // frases com duas ou mais palavras ficam na coleção manual de falas
        // conectadas (`audio/language/pronunciation/connected-speech/{letra}`).
        // Nada aqui é sintetizado sob demanda: se o MP3 não existir, o navegador
        // fala o trecho.
        const meaning = word ?? spoken;
        // MP3s manuais explícitos vêm antes de qualquer caminho; linking
        // sounds usam a coleção de falas conectadas, uma URL por versão.
        const hasManualAudio =
          Boolean(chunk.audio?.length) || chunk.kind === "linking";
        const sources =
          chunk.audio && chunk.audio.length > 0
            ? chunk.audio
            : chunk.kind === "linking"
              ? connectedSpeechAudioUrls(spoken)
              : [
                  session
                    ? word
                      ? dictionaryTtsMediaUrl(word)
                      : connectedSpeechMediaUrl(spoken)
                    : "",
                ];
        // Frases como “New Zealand” podem existir como verbete do dicionário
        // (`dictionary/{letra}`) mesmo sem MP3 na coleção de falas conectadas.
        const fallbackSource =
          session &&
          !hasManualAudio &&
          chunk.kind !== "linking" &&
          !word &&
          sources[0]
            ? dictionaryTtsMediaUrl(spoken)
            : undefined;
        const content =
          typeof value === "string" ? (
            <span className="font-normal">{value}</span>
          ) : (
            <span className="font-normal">
              <InlineRichContent value={value} />
            </span>
          );

        return sources.map((source, sourceIndex) => (
          <Audio
            key={`${text}-${index}-${sourceIndex}`}
            src={source}
            fallbackSrc={fallbackSource}
            fallbackText={spoken}
            speechLang="en-US"
            ariaLabel={
              chunk.kind === "linking"
                ? `${connectedSpeech ? "Play connected speech" : "Play linking sound"}: ${spoken}${
                    sources.length > 1 ? ` (${sourceIndex + 1})` : ""
                  }`
                : `Play ${spoken}`
            }
            onActivate={
              chunk.kind !== "linking"
                ? () => openWordMeaning(meaning)
                : undefined
            }
            wrapperClassName="h-10! w-auto! min-w-0! [&>span]:px-3! [&>span]:py-0!"
          >
            {content}
            {sources.length > 1 && (
              <span className="ml-1 align-super text-xs font-bold text-slate-500">
                {sourceIndex + 1}
              </span>
            )}
          </Audio>
        ));
      })}
    </div>
  );
}
