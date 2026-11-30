import { a1SkeletonLessons } from "../../skeleton-lessons";
import { canYou } from "./can-you";
import { conceptCheck } from "./concept-check";
import { languageFocus } from "./language-focus";
import { listen } from "./listen";
import { tryIt } from "./try-it";
import { useIt } from "./use-it";
import { getReady } from "./get-ready";

export const a1Unit1Lesson2 = {
  ...a1SkeletonLessons["1/2"],
  steps: [getReady, listen, languageFocus, conceptCheck, tryIt, useIt, canYou],
};
