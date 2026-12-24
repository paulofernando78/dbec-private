import type { AudiobookSentence, AudiobookSentenceSegment } from "./index";

export type AudiobookSentenceTrack = AudiobookSentence;

type SentenceInput =
  | string
  | readonly AudiobookSentenceSegment[];

/**
 * Cria o helper de frases de um audiobook a partir da pasta de áudio do livro.
 * Cada frase vira um clipe próprio, numerado na ordem em que aparece na seção.
 *
 * Cada frase pode ser uma string (texto sem marcação) ou uma lista de
 * segmentos com tempos manuais. Nesse caso o texto da frase é montado juntando
 * os textos dos segmentos, e os mesmos tempos alimentam o player de repetição.
 */
export const createSentenceTracks =
  (audioBase: string) =>
  (
    sectionId: string,
    sentences: readonly SentenceInput[],
  ): AudiobookSentenceTrack[] =>
    sentences.map((sentence, index) => {
      const audio = `${audioBase}/${sectionId}/sentence-${index + 1}.mp3`;
      const sentenceBySentenceAudio = `${audioBase}/${sectionId}/sentence-by-sentence/sentence-${index + 1}.mp3`;

      if (typeof sentence !== "string") {
        return {
          text: sentence.map((segment) => segment.text).join(" "),
          segments: sentence,
          audio,
          sentenceBySentenceAudio,
        };
      }

      return {
        text: sentence,
        audio,
        sentenceBySentenceAudio,
      };
    });
