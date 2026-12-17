export type EverydayLessonSectionKey =
  | "get-ready"
  | "key-vocabulary"
  | "listen"
  | "listen-steps"
  | "special-attention"
  | "practice"
  | "retell-the-steps";

export const everydayLessonSectionLabels: Record<
  EverydayLessonSectionKey,
  string
> = {
  "get-ready": "Get Ready",
  "key-vocabulary": "Key Vocabulary",
  listen: "Listen",
  "listen-steps": "Listen to Steps",
  "special-attention": "For Special Attention",
  practice: "Practice",
  "retell-the-steps": "Retell the Steps",
};
