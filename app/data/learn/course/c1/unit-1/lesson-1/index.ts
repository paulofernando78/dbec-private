import type { LessonContent } from "../../../a1/skeleton-lessons";
import { canYou } from "./can-you";
import { conceptCheck } from "./concept-check";
import { getReady } from "./get-ready";
import { languageFocus } from "./language-focus";
import { listen } from "./listen";
import { tryIt } from "./try-it";
import { useIt } from "./use-it";

export const c1Unit1Lesson1: LessonContent = {
  level: "c1",
  unit: { number: 1, title: "Friendship and Connection" },
  lesson: { number: 1, title: "What Makes a True Friend?" },
  finalTask:
    "Discuss a friendship dilemma with a partner, respond to their view, and agree on practical advice using the target language.",
  successCriteria: [
    "defines a true friend and supports the definition with an example",
    "uses at least four friendship expressions accurately",
    "responds to a partner’s view and qualifies agreement or disagreement",
  ],
  celtaPlan: {
    objective:
      "Define and describe friendship, express opinions and preferences, and discuss what friends should have in common using phrasal verbs and friendship vocabulary.",
    evidence:
      "Learners sustain a two-minute discussion about a real friendship dilemma, use at least four target expressions accurately, and respond to a partner’s view before reaching agreement.",
    stages: [
      {
        name: "Lead-in (5 min)",
        interaction: "pairs, then class",
        purpose:
          "Interpret the picture and elicit beliefs about trust, reciprocity, and shared interests.",
      },
      {
        name: "Listening for gist and stance (10 min)",
        interaction: "individual, then pairs",
        purpose:
          "Identify Owen’s concern, Nadia’s advice, and the distinction between keeping score and reciprocity.",
      },
      {
        name: "Language analysis (15 min)",
        interaction: "teacher-class, then pairs",
        purpose:
          "Clarify meaning, form, and pronunciation of seven friendship expressions and check meaning.",
      },
      {
        name: "Controlled practice (10 min)",
        interaction: "individual, then pairs",
        purpose:
          "Rebuild key sentences, attending to dependent prepositions and word order.",
      },
      {
        name: "Communicative task (15 min)",
        interaction: "pairs",
        purpose:
          "Exchange a friendship dilemma, ask clarifying questions, and negotiate practical advice.",
      },
      {
        name: "Feedback and retry (5 min)",
        interaction: "teacher-class, then pairs",
        purpose:
          "Correct one priority error, then repeat the exchange with a new dilemma.",
      },
    ],
    feedbackFocus:
      "Prioritize dependent prepositions (fall back on, gravitate toward, count on) and the distinction between reciprocity and keeping score.",
  },
  steps: [getReady, listen, languageFocus, conceptCheck, tryIt, useIt, canYou],
};
