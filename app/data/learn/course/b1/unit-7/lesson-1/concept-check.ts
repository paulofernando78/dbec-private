import type { ConceptCheckData } from "../../../lesson-step-types";

export const conceptCheck = {
  type: "concept-check",
  slug: "check-meaning",
  label: "Check meaning",
  instruction: "Check the meaning. Choose the answer that matches the sentence.",
  questions: [
    {
      context: "Several habitats have been destroyed.",
      question: "Is the focus the habitats or the people responsible?",
      options: ["The habitats", "The people responsible"],
      answer: "The habitats",
    },
    {
      context: "Coastal areas are being damaged.",
      question: "Is the damage ongoing?",
      options: ["Yes", "No"],
      answer: "Yes",
    },
    {
      context: "The roads aren’t being repaired due to a lack of funding.",
      question: "Which phrase introduces the cause?",
      options: ["due to", "aren’t being"],
      answer: "due to",
    },
    {
      context: "Many public parks have been lost through overbuilding.",
      question: "Does through introduce a cause?",
      options: ["Yes", "No"],
      answer: "Yes",
    },
  ],
} satisfies ConceptCheckData;
