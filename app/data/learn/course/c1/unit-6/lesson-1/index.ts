import type { LessonContent } from "../../../a1/skeleton-lessons";
import { canYou } from "./can-you";
import { conceptCheck } from "./concept-check";
import { getReady } from "./get-ready";
import { languageFocus } from "./language-focus";
import { listen } from "./listen";
import { tryIt } from "./try-it";
import { useIt } from "./use-it";

export const c1Unit6Lesson1: LessonContent = {
  level: "c1",
  unit: { number: 6, title: "Music, Taste, and Success" },
  lesson: { number: 1, title: "The Soundtrack of Our Lives" },
  finalTask:
    "Recommend a piece of music to a partner, justify the recommendation with double comparatives, and agree on what to listen for first.",
  successCriteria: [
    "describes a piece of music precisely, using at least three collocations for arrangement, rhythm, or production",
    "uses two double comparatives with the correct parallel word order",
    "responds to a partner’s hesitation and negotiates a condition for listening",
  ],
  celtaPlan: {
    objective:
      "Share nuanced views about music, compare personal tastes and styles, and discuss the role of music in different contexts using double comparatives and collocations for describing music.",
    evidence:
      "Learners describe an album in three sentences, use two accurate double comparatives, and respond to a partner’s doubt with a condition rather than abandoning the recommendation.",
    stages: [
      {
        name: "Lead-in (5 min)",
        interaction: "pairs, then class",
        purpose:
          "Interpret the listener’s reaction in the picture and elicit how rhythm and arrangement shape attention.",
      },
      {
        name: "Listening for gist and stance (10 min)",
        interaction: "individual, then pairs",
        purpose:
          "Identify what Mira and Tomas agree about the album and how each of them evaluates its production.",
      },
      {
        name: "Language analysis (15 min)",
        interaction: "teacher-class, then pairs",
        purpose:
          "Clarify meaning, form, and pronunciation of six double comparatives and music collocations, then check meaning.",
      },
      {
        name: "Controlled practice (10 min)",
        interaction: "individual, then pairs",
        purpose:
          "Rebuild key sentences, attending to parallel comparative order and adjective versus adverb forms.",
      },
      {
        name: "Communicative task (15 min)",
        interaction: "pairs",
        purpose:
          "Recommend an album, answer questions about its demands, and agree on a first track and listening condition.",
      },
      {
        name: "Feedback and retry (5 min)",
        interaction: "teacher-class, then pairs",
        purpose:
          "Correct one priority error in comparative order, then repeat the exchange with a different album.",
      },
    ],
    feedbackFocus:
      "Prioritize parallel word order in the more …, the more … and the choice between an adjective (the more restrained) and an adverb (the more actively) in each half.",
  },
  steps: [getReady, listen, languageFocus, conceptCheck, tryIt, useIt, canYou],
};
