import { aiExpertWarning } from "./ai-expert-warning";

export type { ShortVideoLesson } from "./ai-expert-warning";

export const shortVideosPath = "/authentic-content/short-videos";

export const shortVideoLessons = [aiExpertWarning].sort((firstLesson, secondLesson) =>
  firstLesson.publishedAt.localeCompare(secondLesson.publishedAt),
);

export const featuredShortVideoHref = `${shortVideosPath}/${shortVideoLessons[0]?.slug ?? ""}`;
