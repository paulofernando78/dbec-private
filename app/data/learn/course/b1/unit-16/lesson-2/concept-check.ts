import type { ConceptCheckData } from "../../../lesson-step-types";

export const conceptCheck = {
  type: "concept-check",
  slug: "check-meaning",
  label: "Check meaning",
  instruction: "Check the meaning. Choose the answer that matches the sentence.",
  questions: [
    {
      context: "By next year, I’ll have completed my certification.",
      question: "Will it be complete by that future point?",
      options: ["Yes", "No"],
      answer: "Yes",
    },
    {
      context: "I’ll be working with a new team by the end of the year.",
      question: "Is this an activity expected around a future time?",
      options: ["Yes", "No"],
      answer: "Yes",
    },
    {
      context: "What would you like to have achieved in five years?",
      question: "Is this about a past or a future achievement?",
      options: ["A future achievement", "A past achievement"],
      answer: "A future achievement",
    },
    {
      context: "I’ll have finished the marathon by next spring.",
      question: "Has the speaker finished it now?",
      options: ["Yes", "No"],
      answer: "No",
    },
  ],
} satisfies ConceptCheckData;
