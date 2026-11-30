import { a2B1SkeletonLessons } from "../../skeleton-lessons";
import { conceptCheck } from "./concept-check";
import { languageFocus } from "./language-focus";
import { listen } from "./listen";
import { tryIt } from "./try-it";

const baseLesson = a2B1SkeletonLessons["7/1"];

export const a2B1Unit7Lesson1 = {
  ...baseLesson,
  steps: baseLesson.steps.map((step) => {
    if (step.type === "listen") return listen;
    if (step.type === "concept-check") return conceptCheck;
    if (step.type === "language-focus") return languageFocus;
    if (step.type === "try-it") return tryIt;
    return step;
  }),
};
