import type { ConceptCheckData } from "../../../lesson-step-types";

export const conceptCheck = {
  type: "concept-check",
  slug: "check-meaning",
  label: "Check meaning",
  instruction:
    "Check the meaning. Choose the answer that matches the situation.",
  questions: [
    {
      context: "I have a lot of cousins.",
      question: "How many cousins does the speaker have?",
      options: ["A large number", "A small number", "Zero"],
      answer: "A large number",
    },
    {
      context: "I have a few cousins.",
      question: "How many cousins does the speaker have?",
      options: ["None", "A small number", "A very large number"],
      answer: "A small number",
    },
    {
      context: "I don’t have ___ brothers or sisters.",
      question: "Which word completes the sentence?",
      options: ["any", "a few", "a lot of"],
      answer: "any",
    },
    {
      context: "You want to ask about the number of someone’s cousins.",
      question: "Which question is correct?",
      options: [
        "How much cousins do you have?",
        "How many cousins do you have?",
        "How many cousins you have?",
      ],
      answer: "How many cousins do you have?",
    },
  ],
} satisfies ConceptCheckData;
