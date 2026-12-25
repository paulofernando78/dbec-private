import type { AudiobookSentence, AudiobookSentenceSegment } from "./index";

export type AudiobookSentenceTrack = AudiobookSentence;

type SentenceInput =
  | string
  | readonly AudiobookSentenceSegment[];

/**
 * Versão dos MP3 de frase (narração e `cut/`). Suba o número quando os arquivos
 * forem regravados: a URL muda e o navegador e o CDN baixam o novo em vez de
 * continuar servindo o antigo.
 */
const sentenceAudioVersion = 2;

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

      const audio = `${audioBase}/${sectionId}/sentence-${index + 1}.mp3?v=${sentenceAudioVersion}`;
      const sentenceBySentenceAudio = `${audioBase}/${sectionId}/cut/sentence-${index + 1}.mp3?v=${sentenceAudioVersion}`;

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
