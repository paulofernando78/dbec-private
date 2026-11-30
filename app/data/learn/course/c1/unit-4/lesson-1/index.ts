import type { LessonContent } from "../../../a1/skeleton-lessons";
import { canYou } from "./can-you";
import { conceptCheck } from "./concept-check";
import { getReady } from "./get-ready";
import { languageFocus } from "./language-focus";
import { listen } from "./listen";
import { tryIt } from "./try-it";
import { useIt } from "./use-it";

export const c1Unit4Lesson1: LessonContent = {
  level: "c1",
  unit: { number: 4, title: "Beliefs, Luck, and the Unexplained" },
  lesson: { number: 1, title: "Why We Believe" },
  finalTask:
    "Interview a partner about a belief or ritual from their background, challenge or refine the reading they offer, and agree on one shared interpretation using reporting clauses and expressions with luck.",
  successCriteria: [
    "describes a belief or ritual precisely enough for an outsider to picture it",
    "reports other people’s views cautiously with at least three reporting clauses",
    "distinguishes superstition from caution and qualifies a claim about luck",
  ],
  celtaPlan: {
    objective:
      "Describe superstitions from different cultures, compare personal beliefs, and discuss ideas about luck using reporting clauses and expressions with luck.",
    evidence:
      "Learners sustain a three-minute interview about a personal belief, use at least three reporting clauses accurately, and reframe one practice as either superstition or caution with a reason.",
    stages: [
      {
        name: "Lead-in (5 min)",
        interaction: "pairs, then class",
        purpose:
          "Interpret the picture and elicit what the behavior might be meant to prevent or bring about.",
      },
      {
        name: "Listening for gist and stance (10 min)",
        interaction: "individual, then pairs",
        purpose:
          "Identify Mira’s position on the lucky jacket and the distinction she draws between superstition and caution.",
      },
      {
        name: "Language analysis (15 min)",
        interaction: "teacher-class, then pairs",
        purpose:
          "Clarify meaning, form, and pronunciation of six reporting clauses and expressions with luck, then check meaning.",
      },
      {
        name: "Controlled practice (10 min)",
        interaction: "individual, then pairs",
        purpose:
          "Rebuild key sentences, attending to the that-clause boundary and to the preposition in attribute to.",
      },
      {
        name: "Communicative task (15 min)",
        interaction: "pairs",
        purpose:
          "Interview a partner about a belief from their background and negotiate a shared interpretation.",
      },
      {
        name: "Feedback and retry (5 min)",
        interaction: "teacher-class, then pairs",
        purpose:
          "Correct one priority error, then repeat the interview with the second card.",
      },
    ],
    feedbackFocus:
      "Prioritize the that-clause after reporting verbs, the preposition in attribute something to something, and the difference between reporting a claim and endorsing it.",
  },
  steps: [getReady, listen, languageFocus, conceptCheck, tryIt, useIt, canYou],
};
