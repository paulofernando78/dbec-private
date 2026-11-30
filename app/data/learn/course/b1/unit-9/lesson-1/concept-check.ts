import type { ConceptCheckData } from "../../../lesson-step-types";

export const conceptCheck = {
  type: "concept-check",
  slug: "check-meaning",
  label: "Check meaning",
  instruction: "Check the meaning. Choose the answer that matches the sentence.",
  questions: [
    {
      context: "I’m having my laptop repaired.",
      question: "Am I repairing it myself?",
      options: ["Yes", "No"],
      answer: "No",
    },
    {
      context: "We had the office windows cleaned.",
      question: "Did another person clean them?",
      options: ["Yes", "No"],
      answer: "Yes",
    },
    {
      context: "She gets her hair cut near the station.",
      question: "Does she cut her own hair?",
      options: ["Yes", "No"],
      answer: "No",
    },
    {
      context: "You can have it washed at the auto shop.",
      question: "Who washes the car?",
      options: ["The auto shop", "You"],
      answer: "The auto shop",
    },
  ],
} satisfies ConceptCheckData;
