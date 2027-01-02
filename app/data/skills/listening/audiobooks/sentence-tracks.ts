import type { ContentValue, RichContent } from "@/helpers/content";
import type {
  AudiobookLinkingSound,
  AudiobookSentence,
  AudiobookSentenceSegment,
} from "./index";
import { linkingSound, linkingText } from "./connected-speech";

export type AudiobookSentenceTrack = AudiobookSentence;

type SentenceInput =
  | string
  | readonly AudiobookSentenceSegment[]
  | {
      text: string;
      translation?: string;
      newParagraph?: boolean;
    }
  | {
      segments: readonly AudiobookSentenceSegment[];
      linkingSounds?: readonly (string | AudiobookLinkingSound)[];
      translation?: string;
      newParagraph?: boolean;
    };

/**
 * Versão dos MP3 de frase. O middleware de mídia revalida pelo ETag do R2, então
 * regravar os arquivos não exige subir este número. Só use um bump para
 * descartar cópias antigas que algum navegador ainda tenha guardado com o
 * antigo Cache-Control `immutable`.
 */
const sentenceAudioVersion = 5;

const isSegmentList = (
  sentence: SentenceInput,
): sentence is readonly AudiobookSentenceSegment[] => Array.isArray(sentence);

const plainText = (value: ContentValue): string => {
  if (typeof value === "string") return value;
  if (value.parts) return value.parts.map(plainText).join("");
  return value.part ?? "";
};

const segmentText = (text: string | RichContent) =>
  typeof text === "string" ? text : text.map(plainText).join("");

const joinSegments = (segments: readonly AudiobookSentenceSegment[]) =>
  segments.map((segment) => segmentText(segment.text)).join(" ");

/**
 * O texto plano de um segmento passa pelo catálogo de linking sounds: escrever
 * `{ text: "for a" }` já vira `{ text: ["fo", underline("r a")] }` quando o
 * termo está catalogado.
 */
const resolveSegment = (
  segment: AudiobookSentenceSegment,
): AudiobookSentenceSegment =>
  typeof segment.text === "string"
    ? { ...segment, text: linkingText(segment.text) }
    : segment;

const resolveLinkingSound = (
  sound: string | AudiobookLinkingSound,
): AudiobookLinkingSound =>
  typeof sound === "string" ? linkingSound(sound) : sound;

/**
 * Cria o helper de frases de um audiobook a partir da pasta de áudio do livro.
 * Cada frase vira um clipe próprio, numerado na ordem em que aparece na seção.
 *
 * Cada frase pode ser uma string (texto sem marcação), uma lista de segmentos
 * com tempos manuais ou um objeto com `text`/`segments` e `translation`. Nesse
 * caso o texto da frase é montado juntando os textos dos segmentos, e os
 * mesmos tempos alimentam o player de repetição.
 */
export const createSentenceTracks =
  (audioBase: string) =>
  (
    sectionId: string,
    sentences: readonly SentenceInput[],
  ): AudiobookSentenceTrack[] =>
    sentences.map((sentence, index) => {
      // O áudio rápido (fala corrida da página e coelho) fica na raiz da
      // seção; a versão lenta (tartaruga) fica em `sentence-by-sentence/`.
      const audio = `${audioBase}/${sectionId}/sentence-${index + 1}.mp3?v=${sentenceAudioVersion}`;
      const slowAudio = `${audioBase}/${sectionId}/sentence-by-sentence/sentence-${index + 1}.mp3?v=${sentenceAudioVersion}`;

      if (typeof sentence === "string") {
        return {
          text: sentence,
          audio,
          slowAudio,
        };
      }

      if (isSegmentList(sentence)) {
        const segments = sentence.map(resolveSegment);
        return {
          text: joinSegments(segments),
          segments,
          audio,
          slowAudio,
        };
      }

      if ("segments" in sentence) {
        const segments = sentence.segments.map(resolveSegment);
        return {
          text: joinSegments(segments),
          translation: sentence.translation,
          newParagraph: sentence.newParagraph,
          segments,
          linkingSounds: sentence.linkingSounds?.map(resolveLinkingSound),
          audio,
          slowAudio,
        };
      }

      return {
        text: sentence.text,
        translation: sentence.translation,
        newParagraph: sentence.newParagraph,
        audio,
        slowAudio,
      };
    });
