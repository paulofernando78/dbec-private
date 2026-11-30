import type { LessonContent } from "../../../a1/skeleton-lessons";
import { canYou } from "./can-you";
import { conceptCheck } from "./concept-check";
import { getReady } from "./get-ready";
import { languageFocus } from "./language-focus";
import { listen } from "./listen";
import { tryIt } from "./try-it";
import { useIt } from "./use-it";

export const c1Unit3Lesson1: LessonContent = {
  level: "c1",
  unit: { number: 3, title: "Progress and Digital Life" },
  lesson: { number: 1, title: "The Promise and Risk of Innovation" },
  finalTask:
    "Review a new technology with a partner, weigh its benefits against its risks, and agree on the conditions under which it should be released.",
  successCriteria: [
    "presents two concrete benefits and two concrete risks with precise adjectives",
    "uses definite, indefinite, and zero articles accurately with abstract nouns",
    "proposes a condition for release and names one measure to monitor afterwards",
  ],
  celtaPlan: {
    objective:
      "Discuss scientific advances, analyse their positive effects and negative consequences, and express caution or confidence using definite and indefinite articles and precise adjectives for technology-related issues.",
    evidence:
      "Learners present a technology, respond to a challenge about who bears the risk, and agree on a conditional recommendation using at least four target patterns.",
    stages: [
      {
        name: "Lead-in (5 min)",
        interaction: "pairs, then class",
        purpose:
          "Interpret the innovation in the picture and elicit who should decide whether it is safe.",
      },
      {
        name: "Listening for gist and stance (10 min)",
        interaction: "individual, then pairs",
        purpose:
          "Identify Amara’s qualified support, her objection to the hospital’s confidence, and her demand for published error rates.",
      },
      {
        name: "Language analysis (15 min)",
        interaction: "teacher-class, then pairs",
        purpose:
          "Clarify article choice with abstract and plural nouns and the meaning of six adjectives for innovation.",
      },
      {
        name: "Controlled practice (10 min)",
        interaction: "individual, then pairs",
        purpose:
          "Rebuild key sentences, deciding between a, an, the, and zero article.",
      },
      {
        name: "Communicative task (15 min)",
        interaction: "pairs",
        purpose:
          "Exchange trial evidence and affected-party reports, then negotiate release conditions.",
      },
      {
        name: "Feedback and retry (5 min)",
        interaction: "teacher-class, then pairs",
        purpose:
          "Correct one priority error, then repeat the review with a different technology and a different risk.",
      },
    ],
    feedbackFocus:
      "Prioritize article choice with uncountable and abstract nouns (progress, innovation, risk) and the difference between promising, unproven, and proven.",
  },
  steps: [getReady, listen, languageFocus, conceptCheck, tryIt, useIt, canYou],
};
