import type { LessonContent } from "../../../a1/skeleton-lessons";
import { canYou } from "./can-you";
import { conceptCheck } from "./concept-check";
import { getReady } from "./get-ready";
import { languageFocus } from "./language-focus";
import { listen } from "./listen";
import { tryIt } from "./try-it";
import { useIt } from "./use-it";

export const c1Unit11Lesson2: LessonContent = {
  level: "c1",
  unit: { number: 11, title: "Achievement, Influence, and Role Models" },
  lesson: { number: 2, title: "People Who Inspire Us" },
  finalTask:
    "Interview a partner about their nominee for a community award, compare the two candidates, and agree on one nominee with a justified recommendation.",
  successCriteria: [
    "explains why a person is admirable using evidence from their behaviour rather than reputation",
    "uses at least two phrasal verbs and two compound adjectives accurately and naturally",
    "compares two candidates fairly and supports the final recommendation with a stated reason",
  ],
  celtaPlan: {
    objective:
      "Explain why particular people are admirable, describe the qualities of effective role models, and discuss heroic behaviour in everyday life using phrasal verbs and compound adjectives related to personal characteristics.",
    evidence:
      "Learners interview a partner, present a nominee in under two minutes, use four target expressions accurately, and justify a joint recommendation while acknowledging the other candidate’s strengths.",
    stages: [
      {
        name: "Lead-in (5 min)",
        interaction: "pairs, then class",
        purpose:
          "Interpret the picture and elicit what makes admiration credible rather than merely admiring.",
      },
      {
        name: "Listening for gist and stance (10 min)",
        interaction: "individual, then pairs",
        purpose:
          "Identify why Sofia prefers Rosa, what the award would cost Rosa, and how the nomination should be framed.",
      },
      {
        name: "Language analysis (15 min)",
        interaction: "teacher-class, then pairs",
        purpose:
          "Clarify meaning, form, and pronunciation of five phrasal verbs and three compound adjectives; check meaning.",
      },
      {
        name: "Controlled practice (10 min)",
        interaction: "individual, then pairs",
        purpose:
          "Rebuild sentences, attending to particle position and hyphenation.",
      },
      {
        name: "Communicative task (15 min)",
        interaction: "pairs",
        purpose:
          "Interview each other about two nominees, compare the cases, and agree on one recommendation.",
      },
      {
        name: "Feedback and retry (5 min)",
        interaction: "teacher-class, then pairs",
        purpose:
          "Correct one priority error, then repeat the interview with the second pair of cards.",
      },
    ],
    feedbackFocus:
      "Prioritize the particle in look up to, own up to, and back down on, and the distinction between compound adjectives that describe character and those that describe reputation.",
  },
  steps: [getReady, listen, languageFocus, conceptCheck, tryIt, useIt, canYou],
};
