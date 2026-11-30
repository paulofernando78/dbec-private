import { a2B1SkeletonLessons } from "../../skeleton-lessons";
import { languageFocus } from "./language-focus";
import { listen } from "./listen";
import { getReady } from "./get-ready";
import { tryIt } from "./try-it";
import { conceptCheck } from "./concept-check";

const baseLesson = a2B1SkeletonLessons["1/1"];

export const a2B1Unit1Lesson1 = {
  ...baseLesson,
  steps: baseLesson.steps.map((step) => {
    if (step.type === "get-ready") return getReady;
    if (step.type === "listen") return listen;
    if (step.type === "language-focus") return languageFocus;
    if (step.type === "try-it") return tryIt;
    if (step.type === "concept-check") return conceptCheck;
    return step;
  }),
};
