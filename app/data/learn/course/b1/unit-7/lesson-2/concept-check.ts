import type { ConceptCheckData } from "../../../lesson-step-types";

export const conceptCheck = {
  type: "concept-check",
  slug: "check-meaning",
  label: "Check meaning",
  instruction: "Check the meaning. Choose the answer that matches the sentence.",
  questions: [
    {
      context: "One way to reduce waste is to repair more products.",
      question: "Is repairing presented as a solution?",
      options: ["Yes", "No"],
      answer: "Yes",
    },
    {
      context: "The best way to fight unemployment is to create more jobs.",
      question: "What is being suggested?",
      options: ["Creating jobs", "Fighting unemployment"],
      answer: "Creating jobs",
    },
    {
      context: "Another way to stop them is to get a news station to run a story.",
      question: "Does the speaker write the story?",
      options: ["Yes", "No"],
      answer: "No",
    },
    {
      context: "The best way to cut emissions is to invest in public transport.",
      question: "Does this present the strongest solution?",
      options: ["Yes", "No"],
      answer: "Yes",
    },
  ],
} satisfies ConceptCheckData;
