import type { LessonContent } from "../../../a1/skeleton-lessons";
import { canYou } from "./can-you";
import { conceptCheck } from "./concept-check";
import { getReady } from "./get-ready";
import { languageFocus } from "./language-focus";
import { listen } from "./listen";
import { tryIt } from "./try-it";
import { useIt } from "./use-it";

export const c1Unit2Lesson2: LessonContent = {
  level: "c1",
  unit: { number: 2, title: "Style and First Impressions" },
  lesson: { number: 2, title: "The Image We Project" },
  finalTask:
    "Debrief an interview with a partner, combining conflicting observations into one coherent account of the impression a candidate made.",
  successCriteria: [
    "describes appearance and behaviour with precise, non-judgmental adjectives",
    "uses at least two cleft sentences to highlight what shaped the impression",
    "revises an initial judgment when the partner supplies contrary evidence",
  ],
  celtaPlan: {
    objective:
      "Explain how first impressions are formed, describe outward appearance, and discuss how people respond to appearance using cleft sentences with what and precise adjectives for physical presentation.",
    evidence:
      "Learners combine two sets of notes, use at least two cleft sentences accurately, and revise their initial judgment in response to a partner’s evidence.",
    stages: [
      {
        name: "Lead-in (5 min)",
        interaction: "pairs, then class",
        purpose:
          "Interpret the picture and elicit which details create an impression and which complicate it.",
      },
      {
        name: "Listening for gist and stance (10 min)",
        interaction: "individual, then pairs",
        purpose:
          "Identify Lucia’s point about Marek’s entrance and the contrast between formality and ease.",
      },
      {
        name: "Language analysis (15 min)",
        interaction: "teacher-class, then pairs",
        purpose:
          "Clarify meaning, form, and pronunciation of what-clefts, an it-cleft, and six adjectives for presentation.",
      },
      {
        name: "Controlled practice (10 min)",
        interaction: "individual, then pairs",
        purpose:
          "Rebuild cleft sentences, attending to word order and the X, but Y contrast.",
      },
      {
        name: "Communicative task (15 min)",
        interaction: "pairs",
        purpose:
          "Reconcile appearance notes with behavioural notes and agree on a recommendation.",
      },
      {
        name: "Feedback and retry (5 min)",
        interaction: "teacher-class, then pairs",
        purpose:
          "Correct one priority error, then repeat the debrief with a different candidate profile.",
      },
    ],
    feedbackFocus:
      "Prioritize word order in what-clefts, the parallel after not merely … but …, and adjectives that judge appearance without judging the person.",
  },
  steps: [getReady, listen, languageFocus, conceptCheck, tryIt, useIt, canYou],
};
