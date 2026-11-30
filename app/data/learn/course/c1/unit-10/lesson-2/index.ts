import type { LessonContent } from "../../../a1/skeleton-lessons";
import { canYou } from "./can-you";
import { conceptCheck } from "./concept-check";
import { getReady } from "./get-ready";
import { languageFocus } from "./language-focus";
import { listen } from "./listen";
import { tryIt } from "./try-it";
import { useIt } from "./use-it";

export const c1Unit10Lesson2: LessonContent = {
  level: "c1",
  unit: { number: 10, title: "Language, Influence, and Expression" },
  lesson: { number: 2, title: "Language in Everyday Life" },
  finalTask:
    "Compare an informal message with its formal equivalent, justify each choice of register for a specific reader, and agree on a final wording using quantifier agreement and idioms about language.",
  successCriteria: [
    "identifies at least three register differences that go beyond vocabulary",
    "matches each version to an audience and purpose with a stated reason",
    "uses quantifier constructions with correct subject-verb agreement in discussion",
  ],
  celtaPlan: {
    objective:
      "Discuss varieties of English, evaluate formal and informal language choices, and debate questions of correct and appropriate usage using accurate subject-verb agreement with quantifiers and idioms related to language.",
    evidence:
      "Learners justify three register choices for named audiences, use at least four quantifier constructions with correct agreement, and resolve a disagreement about wording without appealing only to rules.",
    stages: [
      {
        name: "Lead-in (5 min)",
        interaction: "pairs, then class",
        purpose:
          "Interpret the scene’s register and elicit views on rules, variation, and audience.",
      },
      {
        name: "Listening for gist and stance (10 min)",
        interaction: "individual, then pairs",
        purpose:
          "Identify the complaint, Miriam’s distinction between context and correctness, and the agreed solution.",
      },
      {
        name: "Language analysis (15 min)",
        interaction: "teacher-class, then pairs",
        purpose:
          "Clarify meaning, form, and pronunciation of quantifier agreement and language idioms; check meaning.",
      },
      {
        name: "Controlled practice (10 min)",
        interaction: "individual, then pairs",
        purpose:
          "Rebuild sentences, attending to singular and plural verb choice after quantifiers.",
      },
      {
        name: "Communicative task (15 min)",
        interaction: "pairs",
        purpose:
          "Compare two versions of a message, assign each to an audience, and defend a final wording.",
      },
      {
        name: "Feedback and retry (5 min)",
        interaction: "teacher-class, then pairs",
        purpose:
          "Correct one priority error, then repeat the task with a second pair of messages.",
      },
    ],
    feedbackFocus:
      "Prioritize subject-verb agreement after a number of, the number of, the majority of, and neither … nor, and the difference between correct and appropriate.",
  },
  steps: [getReady, listen, languageFocus, conceptCheck, tryIt, useIt, canYou],
};
