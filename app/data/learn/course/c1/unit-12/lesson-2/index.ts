import type { LessonContent } from "../../../a1/skeleton-lessons";
import { canYou } from "./can-you";
import { conceptCheck } from "./concept-check";
import { getReady } from "./get-ready";
import { languageFocus } from "./language-focus";
import { listen } from "./listen";
import { tryIt } from "./try-it";
import { useIt } from "./use-it";

export const c1Unit12Lesson2: LessonContent = {
  level: "c1",
  unit: { number: 12, title: "Business, Work, and Success" },
  lesson: { number: 2, title: "The Workplace We Want" },
  finalTask:
    "Compare two job offers with a partner, interrogate the conditions attached to each, and recommend one with a justified reason using adverb clauses of condition.",
  successCriteria: [
    "describes a job offer with salary, autonomy, and one attached condition",
    "tests a claim with provided that or unless",
    "qualifies a generalisation with even if or insofar as before recommending an offer",
  ],
  celtaPlan: {
    objective:
      "Compare workplace conditions, qualify claims about what makes a job worth staying in, and discuss what success at work should mean, using adverb clauses of condition.",
    evidence:
      "Learners compare two unseen offers for three minutes, test at least one claim with provided that or unless, and recommend an offer with a qualification and a reason.",
    stages: [
      {
        name: "Lead-in (5 min)",
        interaction: "pairs, then class",
        purpose:
          "Interpret the picture and elicit the conditions that make people motivated and willing to speak up.",
      },
      {
        name: "Listening for gist and stance (10 min)",
        interaction: "individual, then pairs",
        purpose:
          "Identify Rafa’s diagnosis, the gap between benefits and management, and the concession he repeats to the board.",
      },
      {
        name: "Language analysis (15 min)",
        interaction: "teacher-class, then pairs",
        purpose:
          "Clarify meaning, form, and pronunciation of five condition clauses and one success-at-work pattern, then check meaning.",
      },
      {
        name: "Controlled practice (10 min)",
        interaction: "individual, then pairs",
        purpose:
          "Rebuild key sentences, attending to tense after the condition clause and to the comma.",
      },
      {
        name: "Communicative task (15 min)",
        interaction: "pairs",
        purpose:
          "Compare two job offers, test the conditions, and agree on a recommendation.",
      },
      {
        name: "Feedback and retry (5 min)",
        interaction: "teacher-class, then pairs",
        purpose:
          "Correct one priority error, then repeat the comparison with a different pair of offers.",
      },
    ],
    feedbackFocus:
      "Prioritize the difference between even if and even though, the double negative after unless, and the comma after a fronted condition clause.",
  },
  steps: [getReady, listen, languageFocus, conceptCheck, tryIt, useIt, canYou],
};
