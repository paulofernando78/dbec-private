import type { LessonContent } from "../../../a1/skeleton-lessons";
import { canYou } from "./can-you";
import { conceptCheck } from "./concept-check";
import { getReady } from "./get-ready";
import { languageFocus } from "./language-focus";
import { listen } from "./listen";
import { tryIt } from "./try-it";
import { useIt } from "./use-it";

export const c1Unit12Lesson1: LessonContent = {
  level: "c1",
  unit: { number: 12, title: "Business, Work, and Success" },
  lesson: { number: 1, title: "From Idea to Enterprise" },
  finalTask:
    "Present a growth decision to a partner acting as an investor, defend it against two challenges, and agree on one safeguard using inverted conditionals and work prepositions.",
  successCriteria: [
    "presents a business opportunity with at least one concrete figure and one stated risk",
    "raises and answers a hypothetical risk using Were … to … or Should …",
    "uses work through, work on, and work out accurately when describing the process",
  ],
  celtaPlan: {
    objective:
      "Discuss business decisions and hypothetical outcomes, and describe working relationships, using inverted conditionals and prepositions that follow work.",
    evidence:
      "Learners present a growth decision for two minutes, respond to two investor challenges with inverted conditionals, and use at least four work expressions accurately.",
    stages: [
      {
        name: "Lead-in (5 min)",
        interaction: "pairs, then class",
        purpose:
          "Interpret the picture and elicit what a company must protect as it grows.",
      },
      {
        name: "Listening for gist and stance (10 min)",
        interaction: "individual, then pairs",
        purpose:
          "Identify the offer Mira is weighing, her reservation about scaling, and Tomas’s condition for the deal.",
      },
      {
        name: "Language analysis (15 min)",
        interaction: "teacher-class, then pairs",
        purpose:
          "Clarify meaning, form, and pronunciation of three inverted conditionals and three work patterns, then check meaning.",
      },
      {
        name: "Controlled practice (10 min)",
        interaction: "individual, then pairs",
        purpose:
          "Rebuild key sentences, attending to the subject that follows had, were, and should.",
      },
      {
        name: "Communicative task (15 min)",
        interaction: "pairs",
        purpose:
          "Present a growth decision, challenge it as an investor, and negotiate one safeguard.",
      },
      {
        name: "Feedback and retry (5 min)",
        interaction: "teacher-class, then pairs",
        purpose:
          "Correct one priority error, then repeat the exchange with a different brief.",
      },
    ],
    feedbackFocus:
      "Prioritize the inverted word order after had, were, and should, and the distinction between work through, work on, and work out.",
  },
  steps: [getReady, listen, languageFocus, conceptCheck, tryIt, useIt, canYou],
};
