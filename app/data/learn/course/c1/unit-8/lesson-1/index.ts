import type { LessonContent } from "../../../a1/skeleton-lessons";
import { canYou } from "./can-you";
import { conceptCheck } from "./concept-check";
import { getReady } from "./get-ready";
import { languageFocus } from "./language-focus";
import { listen } from "./listen";
import { tryIt } from "./try-it";
import { useIt } from "./use-it";

export const c1Unit8Lesson1: LessonContent = {
  level: "c1",
  unit: { number: 8, title: "Shopping, Influence, and Choice" },
  lesson: { number: 1, title: "How We Decide What to Buy" },
  finalTask:
    "Resolve a return at a shop counter, negotiating a refund, an exchange, or an alternative, and then advise a partner who buys on impulse using the target language.",
  successCriteria: [
    "describes a purchase, its fault, and the outcome they want in clear sequence",
    "places direct and indirect objects correctly after offer, give, explain, and recommend",
    "gives or requests advice using at least three shopping expressions",
  ],
  celtaPlan: {
    objective:
      "Compare shopping preferences and experiences, discuss bargains and compulsive shopping, and give or request advice using shopping expressions and accurate placement of direct and indirect objects.",
    evidence:
      "Learners complete a returns exchange in which they state a problem, request a specific outcome, respond to the assistant’s policy, and use at least four target expressions accurately.",
    stages: [
      {
        name: "Lead-in (5 min)",
        interaction: "pairs, then class",
        purpose:
          "Interpret the picture and elicit what need or impulse is driving the shopping choice.",
      },
      {
        name: "Listening for gist and detail (10 min)",
        interaction: "individual, then pairs",
        purpose:
          "Identify Marcus’s problem, the advice Ivy gives, and the difference between a bargain and an impulse buy.",
      },
      {
        name: "Language analysis (15 min)",
        interaction: "teacher-class, then pairs",
        purpose:
          "Clarify meaning, form, and pronunciation of object order and six shopping expressions, then check meaning.",
      },
      {
        name: "Controlled practice (10 min)",
        interaction: "individual, then pairs",
        purpose:
          "Rebuild key sentences, attending to object order and dependent prepositions.",
      },
      {
        name: "Communicative task (15 min)",
        interaction: "pairs",
        purpose:
          "Role-play a return at a shop, then advise a friend about a purchase they are considering.",
      },
      {
        name: "Feedback and retry (5 min)",
        interaction: "teacher-class, then pairs",
        purpose:
          "Correct one priority error, then repeat the return with a different item and policy.",
      },
    ],
    feedbackFocus:
      "Prioritize object order after offer, give, explain, and recommend, and the distinction between a genuine bargain and an impulse buy.",
  },
  steps: [getReady, listen, languageFocus, conceptCheck, tryIt, useIt, canYou],
};
