export type InterviewExample = {
  text: string;
  note: string;
  /** MP3 do exemplo; sem ele o AudioPlayer usa a voz do navegador. */
  audio?: string;
};

export type InterviewStarter = {
  en: string;
  pt: string;
};

export type InterviewArea = {
  profession: string;
  subtitle?: string;
  examples: InterviewExample[];
  /** Aberturas que só fazem sentido nesta área. */
  starters?: InterviewStarter[];
};

export type JobInterviewQuestion = {
  id: string;
  question: string;
  translation: string;
  focus: string;
  /** MP3 da pergunta lida pelo entrevistador; sem ele o player usa a voz do navegador. */
  audio?: string;
  /** Aberturas comuns a todas as áreas. */
  starters: InterviewStarter[];
  areas: InterviewArea[];
  expressions: { en: string; pt: string }[];
  tip: string;
};

export type JobInterviewDialogueLine = {
  speaker: "Interviewer" | "Candidate";
  text: string;
  translation: string;
};
