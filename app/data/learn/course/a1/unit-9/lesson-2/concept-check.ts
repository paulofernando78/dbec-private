import type { ConceptCheckData } from "../../../lesson-step-types";

export const conceptCheck = {
  type: "concept-check",
  slug: "check-meaning",
  label: "Check meaning",
  instruction:
    "Check the meaning. Choose the answer that matches the situation.",
  questions: [
    {
      context: "I always eat breakfast.",
      question: "How often does the speaker eat breakfast?",
      options: ["Some days", "Never", "Every day"],
      answer: "Every day",
    },
    {
      context: "I hardly ever order food.",
      question: "How often does the speaker order food?",
      options: ["Very often", "Almost never", "Every day"],
      answer: "Almost never",
    },
    {
      context: "I usually ___ dinner at home.",
      question: "Which word completes the sentence?",
      options: ["cook", "cooks", "cooking"],
      answer: "cook",
    },
    {
      context: "The speaker drinks no soda at all.",
      question: "Which sentence is correct?",
      options: [
        "I don’t never drink soda.",
        "I never drink soda.",
        "I never don’t drink soda.",
      ],
      answer: "I never drink soda.",
    },
  ],
} satisfies ConceptCheckData;
