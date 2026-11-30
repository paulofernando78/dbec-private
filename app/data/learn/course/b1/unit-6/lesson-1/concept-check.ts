import type { ConceptCheckData } from "../../../lesson-step-types";

export const conceptCheck = {
  type: "concept-check",
  slug: "check-meaning",
  label: "Check meaning",
  instruction: "Check the meaning. Choose the answer that matches the sentence.",
  questions: [
    {
      context: "The screen is cracked.",
      question: "Is the screen damaged?",
      options: ["Yes", "No"],
      answer: "Yes",
    },
    {
      context: "There’s a dent in the bumper.",
      question: "Is dent a noun or an adjective here?",
      options: ["A noun", "An adjective"],
      answer: "A noun",
    },
    {
      context: "The camera lens is scratched.",
      question: "Is scratched describing the lens?",
      options: ["Yes", "No"],
      answer: "Yes",
    },
    {
      context: "The washing machine has a leak.",
      question: "Does the machine leak?",
      options: ["Yes", "No"],
      answer: "Yes",
    },
  ],
} satisfies ConceptCheckData;
