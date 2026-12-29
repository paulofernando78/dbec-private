import { aiExpertWarning } from "./ai-expert-warning";

export type { ShortClipLesson } from "./ai-expert-warning";

export const shortClipsPath = "/authentic-content/short-clips";

export const shortClipLessons = [aiExpertWarning].sort((firstLesson, secondLesson) =>
  firstLesson.publishedAt.localeCompare(secondLesson.publishedAt),
);
