import type {
  AudiobookLinkingSound,
  AudiobookSentence,
  AudiobookSentenceSegment,
} from "./index";

export type AudiobookSentenceTrack = AudiobookSentence;

type SentenceInput =
  | string
  | readonly AudiobookSentenceSegment[]
  | {
      text: string;
      translation?: string;
    }
  | {
      segments: readonly AudiobookSentenceSegment[];
      linkingSounds?: readonly AudiobookLinkingSound[];
      translation?: string;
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

const joinSegments = (segments: readonly AudiobookSentenceSegment[]) =>
  segments.map((segment) => segment.word).join(" ");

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
        return {
          text: joinSegments(sentence),
          segments: sentence,
          audio,
          slowAudio,
        };
      }

      if ("segments" in sentence) {
        return {
          text: joinSegments(sentence.segments),
          translation: sentence.translation,
          segments: sentence.segments,
          linkingSounds: sentence.linkingSounds,
          audio,
          slowAudio,
        };
      }

      return {
        text: sentence.text,
        translation: sentence.translation,
        audio,
        slowAudio,
      };
    });
