import type { LessonContent } from "../../../a1/skeleton-lessons";
import { canYou } from "./can-you";
import { conceptCheck } from "./concept-check";
import { getReady } from "./get-ready";
import { languageFocus } from "./language-focus";
import { listen } from "./listen";
import { tryIt } from "./try-it";
import { useIt } from "./use-it";

export const c1Unit7Lesson1: LessonContent = {
  level: "c1",
  unit: { number: 7, title: "Life in Transition" },
  lesson: { number: 1, title: "How Lifestyles Evolve" },
  finalTask:
    "Tell a partner about someone whose lifestyle changed, establish the details through questions, and evaluate whether the change was liberating or precarious.",
  successCriteria: [
    "uses defining, non-defining, and reduced relative clauses accurately when describing a person",
    "omits the object relative pronoun where possible and keeps the subject pronoun where required",
    "uses at least three negative prefixes (in-, un-, dis-) to describe the consequences of change",
  ],
  celtaPlan: {
    objective:
      "Discuss social trends, describe personal and generational lifestyle changes, and analyze how change affects different people using optional and required relative pronouns and prefixes that create antonyms.",
    evidence:
      "Learners narrate a lifestyle change with at least two relative clauses, ask three questions to establish missing details, and reach a shared judgement about the change.",
    stages: [
      {
        name: "Lead-in (5 min)",
        interaction: "pairs, then class",
        purpose:
          "Interpret the scene and elicit which assumptions about work and stability the people might be questioning.",
      },
      {
        name: "Listening for gist and stance (10 min)",
        interaction: "individual, then pairs",
        purpose:
          "Identify why Ruth left the city and how she weighs liberation against economic insecurity.",
      },
      {
        name: "Language analysis (15 min)",
        interaction: "teacher-class, then pairs",
        purpose:
          "Clarify meaning, form, and pronunciation of six relative-clause patterns and negative prefixes, then check meaning.",
      },
      {
        name: "Controlled practice (10 min)",
        interaction: "individual, then pairs",
        purpose:
          "Rebuild key sentences, deciding in each case whether the relative pronoun is optional or required.",
      },
      {
        name: "Communicative task (15 min)",
        interaction: "pairs",
        purpose:
          "Describe a lifestyle change, question the details, summarise the story, and agree on how to judge it.",
      },
      {
        name: "Feedback and retry (5 min)",
        interaction: "teacher-class, then pairs",
        purpose:
          "Correct one priority error in relative-clause choice, then repeat the exchange with a different person.",
      },
    ],
    feedbackFocus:
      "Prioritize subject versus object relative pronouns (that cannot be deleted as subject), non-defining commas, and the meaning of in-, un-, and dis- prefixes.",
  },
  steps: [getReady, listen, languageFocus, conceptCheck, tryIt, useIt, canYou],
};
