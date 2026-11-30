import { b1SkeletonLessons } from "../../skeleton-lessons";
import { canYou } from "./can-you";
import { conceptCheck } from "./concept-check";
import { languageFocus } from "./language-focus";
import { listen } from "./listen";
import { tryIt } from "./try-it";
import { useIt } from "./use-it";

const baseLesson = b1SkeletonLessons["16/2"];

export const b1Unit16Lesson2 = {
  ...baseLesson,
  steps: baseLesson.steps.map((step) => {
    if (step.type === "listen") return listen;
    if (step.type === "language-focus") return languageFocus;
    if (step.type === "concept-check") return conceptCheck;
    if (step.type === "try-it") return tryIt;
    if (step.type === "use-it") return useIt;
    if (step.type === "can-you") return canYou;
    return step;
  }),
};
