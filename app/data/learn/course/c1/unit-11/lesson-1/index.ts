import type { LessonContent } from "../../../a1/skeleton-lessons";
import { canYou } from "./can-you";
import { conceptCheck } from "./concept-check";
import { getReady } from "./get-ready";
import { languageFocus } from "./language-focus";
import { listen } from "./listen";
import { tryIt } from "./try-it";
import { useIt } from "./use-it";

export const c1Unit11Lesson1: LessonContent = {
  level: "c1",
  unit: { number: 11, title: "Achievement, Influence, and Role Models" },
  lesson: { number: 1, title: "What Drives High Achievers" },
  finalTask:
    "Reconstruct a timeline with a partner and present a ninety-second case study that explains what drove the achievement, using compound and superlative compound adjectives and clear chronological markers.",
  successCriteria: [
    "orders the events so that each cause precedes its effect",
    "describes the achievement with at least three compound adjectives used accurately",
    "explains the values behind the achievement and supports the claim with one specific detail",
  ],
  celtaPlan: {
    objective:
      "Discuss people who have made a significant impact, describe the qualities and values behind exceptional achievement, and organise major events chronologically using compound and superlative compound adjectives.",
    evidence:
      "Learners present a chronological case study, use hyphenated compound adjectives accurately, and justify with one concrete detail why collaboration rather than individual brilliance explains the outcome.",
    stages: [
      {
        name: "Lead-in (5 min)",
        interaction: "pairs, then class",
        purpose:
          "Interpret the scene and elicit beliefs about effort, recognition, and collaboration.",
      },
      {
        name: "Listening for gist and stance (10 min)",
        interaction: "individual, then pairs",
        purpose:
          "Identify the narrative problem, Lena’s objection to the award opening, and her claim about collaboration.",
      },
      {
        name: "Language analysis (15 min)",
        interaction: "teacher-class, then pairs",
        purpose:
          "Clarify meaning, form, and pronunciation of compound adjectives and chronological structures; check meaning.",
      },
      {
        name: "Controlled practice (10 min)",
        interaction: "individual, then pairs",
        purpose:
          "Rebuild sentences, attending to hyphenation, superlative form, and inversion after only after.",
      },
      {
        name: "Communicative task (15 min)",
        interaction: "pairs",
        purpose:
          "Exchange a timeline and outcomes, reorder the events, and present a case study.",
      },
      {
        name: "Feedback and retry (5 min)",
        interaction: "teacher-class, then pairs",
        purpose:
          "Correct one priority error, then repeat the case study with a different timeline.",
      },
    ],
    feedbackFocus:
      "Prioritize hyphenation inside compound adjectives, the position of most in superlative compounds, and auxiliary inversion after only after.",
  },
  steps: [getReady, listen, languageFocus, conceptCheck, tryIt, useIt, canYou],
};
