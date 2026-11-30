import type { ConceptCheckData } from "../../../lesson-step-types";

export const conceptCheck = {
  type: "concept-check",
  slug: "check-meaning",
  label: "Check meaning",
  instruction: "Check the meaning. Choose the answer that matches the sentence.",
  questions: [
    {
      context: "We will spend vacations in space.",
      question: "Is this a prediction about the future?",
      options: ["Yes", "No"],
      answer: "Yes",
    },
    {
      context: "Human beings will be living on another planet.",
      question: "Is this an activity in progress at a future time?",
      options: ["Yes", "No"],
      answer: "Yes",
    },
    {
      context: "By 2050, a company will have built a resort on the moon.",
      question: "Is the resort finished before 2050?",
      options: ["Yes", "No"],
      answer: "Yes",
    },
    {
      context: "We won’t have colonies on Mars.",
      question: "Does won’t make the prediction negative?",
      options: ["Yes", "No"],
      answer: "Yes",
    },
  ],
} satisfies ConceptCheckData;
