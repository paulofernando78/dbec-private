export type AudiobookSentenceTrack = {
  text: string;
  /** Clipe da frase, no padrão `{audioBase}/{seção}/sentence-N.mp3`. */
  audio: string;
};

/**
 * Cria o helper de frases de um audiobook a partir da pasta de áudio do livro.
 * Cada frase vira um clipe próprio, numerado na ordem em que aparece na seção.
 */
export const createSentenceTracks =
  (audioBase: string) =>
  (sectionId: string, texts: readonly string[]): AudiobookSentenceTrack[] =>
    texts.map((text, index) => ({
      text,
      audio: `${audioBase}/${sectionId}/sentence-${index + 1}.mp3`,
    }));
