import type { LessonContent } from "../../../a1/skeleton-lessons";
import { canYou } from "./can-you";
import { conceptCheck } from "./concept-check";
import { getReady } from "./get-ready";
import { languageFocus } from "./language-focus";
import { listen } from "./listen";
import { tryIt } from "./try-it";
import { useIt } from "./use-it";

export const c1Unit5Lesson2: LessonContent = {
  level: "c1",
  unit: { number: 5, title: "Screen Stories and Viewing Culture" },
  lesson: { number: 2, title: "What Makes a Show Work?" },
  finalTask:
    "Pitch a new television format to a partner acting as commissioner, respond to audience data they hold, and negotiate a version you would both greenlight using so … that and such … that.",
  successCriteria: [
    "explains a programme’s success with at least two accurate so … that or such … that clauses",
    "describes the balance between familiarity and uncertainty in a specific format",
    "negotiates one change and one accepted risk without losing the original concept",
  ],
  celtaPlan: {
    objective:
      "Discuss television preferences, explain why programs become popular, and develop and present an idea for a new show using such … that and so … that and vocabulary for types of television programs.",
    evidence:
      "Learners pitch a format in four sentences, use so … that and such … that accurately at least twice, and revise the pitch in response to information they did not have at the start.",
    stages: [
      {
        name: "Lead-in (5 min)",
        interaction: "pairs, then class",
        purpose:
          "Interpret the picture and elicit what keeps an audience curious across episodes.",
      },
      {
        name: "Listening for gist and stance (10 min)",
        interaction: "individual, then pairs",
        purpose:
          "Identify the new format Jonas and Meera are developing and the objection Jonas raises about live decisions.",
      },
      {
        name: "Language analysis (15 min)",
        interaction: "teacher-class, then pairs",
        purpose:
          "Clarify meaning, form, and pronunciation of so … that, such … that, and six items of television vocabulary, then check meaning.",
      },
      {
        name: "Controlled practice (10 min)",
        interaction: "individual, then pairs",
        purpose:
          "Rebuild key sentences, attending to the choice between so and such a.",
      },
      {
        name: "Communicative task (15 min)",
        interaction: "pairs",
        purpose:
          "Pitch a format, exchange audience data, and negotiate a greenlightable version.",
      },
      {
        name: "Feedback and retry (5 min)",
        interaction: "teacher-class, then pairs",
        purpose:
          "Correct one priority error, then pitch the second programme.",
      },
    ],
    feedbackFocus:
      "Prioritize the choice between so + adjective and such a + noun, the that-clause boundary, and the pronunciation of the weak that in result clauses.",
  },
  steps: [getReady, listen, languageFocus, conceptCheck, tryIt, useIt, canYou],
};
