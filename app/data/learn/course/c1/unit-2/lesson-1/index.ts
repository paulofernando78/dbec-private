import type { LessonContent } from "../../../a1/skeleton-lessons";
import { canYou } from "./can-you";
import { conceptCheck } from "./concept-check";
import { getReady } from "./get-ready";
import { languageFocus } from "./language-focus";
import { listen } from "./listen";
import { tryIt } from "./try-it";
import { useIt } from "./use-it";

export const c1Unit2Lesson1: LessonContent = {
  level: "c1",
  unit: { number: 2, title: "Style and First Impressions" },
  lesson: { number: 1, title: "Fashion Choices and Identity" },
  finalTask:
    "Plan an outfit for a specific event with a partner, negotiate the constraints, and explain what the final choice says about identity.",
  successCriteria: [
    "describes personal style with at least four target verb patterns and adjectives",
    "justifies a clothing choice in terms of the impression it creates",
    "negotiates a compromise and states the condition attached to it",
  ],
  celtaPlan: {
    objective:
      "Discuss approaches to fashion, describe personal style and trends, and express opinions about clothing using a range of verb patterns and adjectives related to style.",
    evidence:
      "Learners plan an outfit for a named event, use at least four target patterns accurately, and explain what the finished choice communicates about the wearer.",
    stages: [
      {
        name: "Lead-in (5 min)",
        interaction: "pairs, then class",
        purpose:
          "Interpret the clothing in the picture and elicit views on practicality, expression, and trend-following.",
      },
      {
        name: "Listening for gist and stance (10 min)",
        interaction: "individual, then pairs",
        purpose:
          "Identify Tomas’s worry, Ines’s advice, and the claim that disregarding fashion is still a statement.",
      },
      {
        name: "Language analysis (15 min)",
        interaction: "teacher-class, then pairs",
        purpose:
          "Clarify meaning, form, and pronunciation of six verb patterns and style adjectives, then check meaning.",
      },
      {
        name: "Controlled practice (10 min)",
        interaction: "individual, then pairs",
        purpose:
          "Rebuild key sentences, attending to the verb form after tend, invest, rather than, and would rather.",
      },
      {
        name: "Communicative task (15 min)",
        interaction: "pairs",
        purpose:
          "Plan an outfit under two sets of constraints, negotiate a compromise, and justify the result.",
      },
      {
        name: "Feedback and retry (5 min)",
        interaction: "teacher-class, then pairs",
        purpose:
          "Correct one priority error, then repeat the task for a different event and dress code.",
      },
    ],
    feedbackFocus:
      "Prioritize the form after tend to, invest in, rather than, and would rather, and the distinction between understated, muted, and bland.",
  },
  steps: [getReady, listen, languageFocus, conceptCheck, tryIt, useIt, canYou],
};
