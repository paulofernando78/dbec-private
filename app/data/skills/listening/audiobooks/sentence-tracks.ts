import type { AudiobookSentence, AudiobookSentenceSegment } from "./index";

export type AudiobookSentenceTrack = AudiobookSentence;

type SentenceInput =
  | string
  | {
      text: string;
      segments?: readonly AudiobookSentenceSegment[];
    };

/**
 * Cria o helper de frases de um audiobook a partir da pasta de áudio do livro.
 * Cada frase vira um clipe próprio, numerado na ordem em que aparece na seção.
 *
 * Os segmentos (palavras/linking sounds) podem vir no próprio item ou ser
 * mesclados depois com `withSentenceSegments`, mantendo os tempos manuais em
 * um arquivo separado do texto.
 */
export const createSentenceTracks =
  (audioBase: string) =>
  (
    sectionId: string,
    sentences: readonly SentenceInput[],
  ): AudiobookSentenceTrack[] =>
    sentences.map((sentence, index) => {
      const base = typeof sentence === "string" ? { text: sentence } : sentence;

      return {
        ...base,
        audio: `${audioBase}/${sectionId}/sentence-${index + 1}.mp3`,
      };
    });

/** Mescla os tempos manuais de uma seção nas frases já criadas. */
export const withSentenceSegments =
  (
    segmentsBySentence: readonly (
      | readonly AudiobookSentenceSegment[]
      | undefined
    )[] = [],
  ) =>
  (sentences: readonly AudiobookSentenceTrack[]): AudiobookSentenceTrack[] =>
    sentences.map((sentence, index) => {
      const segments = segmentsBySentence[index];

      return segments ? { ...sentence, segments } : sentence;
    });
