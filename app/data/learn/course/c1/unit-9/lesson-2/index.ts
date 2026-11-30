import type { LessonContent } from "../../../a1/skeleton-lessons";
import { canYou } from "./can-you";
import { conceptCheck } from "./concept-check";
import { getReady } from "./get-ready";
import { languageFocus } from "./language-focus";
import { listen } from "./listen";
import { tryIt } from "./try-it";
import { useIt } from "./use-it";

export const c1Unit9Lesson2: LessonContent = {
  level: "c1",
  unit: { number: 9, title: "Animals, Nature, and Responsibility" },
  lesson: { number: 2, title: "Careers Close to Nature" },
  finalTask:
    "Compare two environmentally focused career paths with a partner, question the conditions of each, and agree on a recommendation that fits the person’s constraints.",
  successCriteria: [
    "describes an environmentally focused career and its working conditions precisely",
    "distinguishes general times and places (whenever, wherever) from specific ones (when, where)",
    "recommends a path and justifies it with reference to the other person’s constraints",
  ],
  celtaPlan: {
    objective:
      "Discuss ways of connecting with nature, describe environmentally focused careers, and express specific or undetermined times and locations using whenever and wherever in contrast with when and where, plus nature-related idioms.",
    evidence:
      "Learners compare two placements, ask about conditions, express one general and one specific time or place, and agree on a recommendation using at least four target expressions accurately.",
    stages: [
      {
        name: "Lead-in (5 min)",
        interaction: "pairs, then class",
        purpose:
          "Interpret the scene and elicit the practical and personal demands of working outdoors.",
      },
      {
        name: "Listening for gist and detail (10 min)",
        interaction: "individual, then pairs",
        purpose:
          "Identify Leila’s worry, the conditions Ruth describes, and the value she places on local knowledge.",
      },
      {
        name: "Language analysis (15 min)",
        interaction: "teacher-class, then pairs",
        purpose:
          "Clarify meaning, form, and pronunciation of whenever, wherever, when, and where, and six career expressions; check meaning.",
      },
      {
        name: "Controlled practice (10 min)",
        interaction: "individual, then pairs",
        purpose:
          "Rebuild key sentences, attending to the difference between general and specific time and place clauses.",
      },
      {
        name: "Communicative task (15 min)",
        interaction: "pairs",
        purpose:
          "Compare two career paths, question their conditions, and negotiate a recommendation.",
      },
      {
        name: "Feedback and retry (5 min)",
        interaction: "teacher-class, then pairs",
        purpose:
          "Correct one priority error, then repeat the comparison with a different pair of careers.",
      },
    ],
    feedbackFocus:
      "Prioritize the choice between whenever/wherever and when/where, and the natural use of nature-related idioms such as a labour of love.",
  },
  steps: [getReady, listen, languageFocus, conceptCheck, tryIt, useIt, canYou],
};
