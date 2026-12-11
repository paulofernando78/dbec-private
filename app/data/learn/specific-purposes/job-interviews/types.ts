export type InterviewExample = {
  text: string;
  note: string;
};

export type InterviewStarter = {
  en: string;
  pt: string;
};

export type InterviewArea = {
  profession: string;
  subtitle?: string;
  examples: InterviewExample[];
  starters: InterviewStarter[];
};

export type JobInterviewQuestion = {
  id: string;
  question: string;
  translation: string;
  focus: string;
  areas: InterviewArea[];
  expressions: { en: string; pt: string }[];
  tip: string;
};

export type JobInterviewDialogueLine = {
  speaker: "Interviewer" | "Candidate";
  text: string;
  translation: string;
};
