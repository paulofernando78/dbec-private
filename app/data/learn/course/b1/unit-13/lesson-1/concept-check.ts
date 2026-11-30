import type { ConceptCheckData } from "../../../lesson-step-types";

export const conceptCheck = {
  type: "concept-check",
  slug: "check-meaning",
  label: "Check meaning",
  instruction: "Check the meaning. Choose the answer that matches the sentence.",
  questions: [
    {
      context: "They must have taken the wrong exit.",
      question: "How certain is the speaker?",
      options: ["Very certain", "Only possible"],
      answer: "Very certain",
    },
    {
      context: "The driver may have misunderstood the directions.",
      question: "Is this certain?",
      options: ["Yes", "No"],
      answer: "No",
    },
    {
      context: "They can’t have arrived yet.",
      question: "Is this a strong deduction that something did not happen?",
      options: ["Yes", "No"],
      answer: "Yes",
    },
    {
      context: "He could have had an emergency.",
      question: "Is this a possible explanation?",
      options: ["Yes", "No"],
      answer: "Yes",
    },
  ],
} satisfies ConceptCheckData;
