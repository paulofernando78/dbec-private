import type { LessonContent } from "../../../a1/skeleton-lessons";
import { canYou } from "./can-you";
import { conceptCheck } from "./concept-check";
import { getReady } from "./get-ready";
import { languageFocus } from "./language-focus";
import { listen } from "./listen";
import { tryIt } from "./try-it";
import { useIt } from "./use-it";

export const c1Unit5Lesson1: LessonContent = {
  level: "c1",
  unit: { number: 5, title: "Screen Stories and Viewing Culture" },
  lesson: { number: 1, title: "Films That Shape the Moment" },
  finalTask:
    "Reconstruct a balanced verdict on a film with a partner who has only read the reviews, then agree on one sentence you would both sign and one reservation you would add, using sentence adverbs and precise film adjectives.",
  successCriteria: [
    "describes a film with at least four precise adjectives, including one concessive contrast",
    "uses sentence adverbs to mark stance before or after a criticism",
    "responds to a review fairly, conceding a point before qualifying or rejecting it",
  ],
  celtaPlan: {
    objective:
      "Discuss movie trends, compare genres, and express nuanced attitudes and preferences using sentence adverbs and precise adjectives for describing films.",
    evidence:
      "Learners sustain a three-minute discussion of a film, use at least four film adjectives accurately, and mark stance with sentence adverbs at least twice before reaching a shared verdict.",
    stages: [
      {
        name: "Lead-in (5 min)",
        interaction: "pairs, then class",
        purpose:
          "Interpret the picture and elicit what makes a scene visually compelling and why responses differ.",
      },
      {
        name: "Listening for gist and stance (10 min)",
        interaction: "individual, then pairs",
        purpose:
          "Identify Marcus’s verdict, the concession he makes, and the reason he values the unresolved ending.",
      },
      {
        name: "Language analysis (15 min)",
        interaction: "teacher-class, then pairs",
        purpose:
          "Clarify meaning, form, and pronunciation of six sentence adverbs and film adjectives, then check meaning.",
      },
      {
        name: "Controlled practice (10 min)",
        interaction: "individual, then pairs",
        purpose:
          "Rebuild key sentences, attending to the position of the sentence adverb and its comma.",
      },
      {
        name: "Communicative task (15 min)",
        interaction: "pairs",
        purpose:
          "Combine first-hand viewing with a critical consensus and negotiate a shared verdict.",
      },
      {
        name: "Feedback and retry (5 min)",
        interaction: "teacher-class, then pairs",
        purpose:
          "Correct one priority error, then repeat the task with the second film.",
      },
    ],
    feedbackFocus:
      "Prioritize the position and punctuation of sentence adverbs and the precise choice between unsettling, sensationalist, restrained, detached, and affecting.",
  },
  steps: [getReady, listen, languageFocus, conceptCheck, tryIt, useIt, canYou],
};
