import type { LessonContent } from "../../../a1/skeleton-lessons";
import { canYou } from "./can-you";
import { conceptCheck } from "./concept-check";
import { getReady } from "./get-ready";
import { languageFocus } from "./language-focus";
import { listen } from "./listen";
import { tryIt } from "./try-it";
import { useIt } from "./use-it";

export const c1Unit9Lesson1: LessonContent = {
  level: "c1",
  unit: { number: 9, title: "Animals, Nature, and Responsibility" },
  lesson: { number: 1, title: "Our Lives with Animals" },
  finalTask:
    "Present an animal welfare case to an adviser, justify a position with ecological evidence, and agree on a decision that addresses both individual welfare and conservation.",
  successCriteria: [
    "describes the animal and its situation with precise vocabulary",
    "uses whoever and whatever clauses accurately to state responsibilities and conditions",
    "responds to an opposing conservation interest and qualifies their own position",
  ],
  celtaPlan: {
    objective:
      "Discuss the roles and physical characteristics of animals, classify different species, and evaluate ethical questions about their use using noun clauses with whoever and whatever and precise animal-related vocabulary.",
    evidence:
      "Learners present a welfare case, answer two challenges about ecological impact, and reach a decision that uses whoever and whatever clauses and at least four target expressions accurately.",
    stages: [
      {
        name: "Lead-in (5 min)",
        interaction: "pairs, then class",
        purpose:
          "Interpret the scene and elicit the tension between caring for individual animals and protecting populations.",
      },
      {
        name: "Listening for gist and detail (10 min)",
        interaction: "individual, then pairs",
        purpose:
          "Identify the goat problem, the options the speakers weigh, and the evidence they agree to gather.",
      },
      {
        name: "Language analysis (15 min)",
        interaction: "teacher-class, then pairs",
        purpose:
          "Clarify meaning, form, and pronunciation of whoever and whatever clauses and six animal-related expressions, then check meaning.",
      },
      {
        name: "Controlled practice (10 min)",
        interaction: "individual, then pairs",
        purpose:
          "Rebuild key sentences, attending to the boundaries of long noun clauses.",
      },
      {
        name: "Communicative task (15 min)",
        interaction: "pairs",
        purpose:
          "Present a sanctuary case, question it against welfare criteria, and negotiate a workable decision.",
      },
      {
        name: "Feedback and retry (5 min)",
        interaction: "teacher-class, then pairs",
        purpose:
          "Correct one priority error, then repeat the case with a different animal and constraint.",
      },
    ],
    feedbackFocus:
      "Prioritize subject–verb agreement after long whoever and whatever clauses, and the distinction between individual welfare and population survival.",
  },
  steps: [getReady, listen, languageFocus, conceptCheck, tryIt, useIt, canYou],
};
