import type { LessonContent } from "../../../a1/skeleton-lessons";
import { canYou } from "./can-you";
import { conceptCheck } from "./concept-check";
import { getReady } from "./get-ready";
import { languageFocus } from "./language-focus";
import { listen } from "./listen";
import { tryIt } from "./try-it";
import { useIt } from "./use-it";

export const c1Unit6Lesson2: LessonContent = {
  level: "c1",
  unit: { number: 6, title: "Music, Taste, and Success" },
  lesson: { number: 2, title: "Finding Your Place in Music" },
  finalTask:
    "Give career advice to a partner who wants to work in music, using will and would for habitual behaviour and agreeing on one realistic next step.",
  successCriteria: [
    "asks two questions that uncover a partner’s situation and definition of success",
    "gives advice using will or would for typical behaviour and at least two industry idioms",
    "qualifies or rejects one piece of advice and proposes an alternative next step",
  ],
  celtaPlan: {
    objective:
      "Discuss career ambitions, give advice to aspiring musicians, and compare different definitions of success using will and would for habits and general truths and idioms from the entertainment industry.",
    evidence:
      "Learners describe an ambition, ask two clarifying questions, give advice with accurate will or would, and negotiate one deadline or condition for moving forward.",
    stages: [
      {
        name: "Lead-in (5 min)",
        interaction: "pairs, then class",
        purpose:
          "Interpret the performance in the picture and elicit what preparation and success mean for a working musician.",
      },
      {
        name: "Listening for gist and stance (10 min)",
        interaction: "individual, then pairs",
        purpose:
          "Identify what Dee values now, how she describes her younger self, and how she reframes a big break.",
      },
      {
        name: "Language analysis (15 min)",
        interaction: "teacher-class, then pairs",
        purpose:
          "Clarify meaning, form, and pronunciation of will and would for habits, six industry idioms, and check meaning.",
      },
      {
        name: "Controlled practice (10 min)",
        interaction: "individual, then pairs",
        purpose:
          "Rebuild key sentences, attending to the position of will and would and to fixed idiom forms.",
      },
      {
        name: "Communicative task (15 min)",
        interaction: "pairs",
        purpose:
          "Exchange an ambition, question it, give advice with idioms, and negotiate a realistic next step.",
      },
      {
        name: "Feedback and retry (5 min)",
        interaction: "teacher-class, then pairs",
        purpose:
          "Correct one priority error, then repeat the advice exchange with a different ambition.",
      },
    ],
    feedbackFocus:
      "Prioritize will versus would in habitual meaning and the fixed forms of pay your dues, a big break, and overnight success.",
  },
  steps: [getReady, listen, languageFocus, conceptCheck, tryIt, useIt, canYou],
};
