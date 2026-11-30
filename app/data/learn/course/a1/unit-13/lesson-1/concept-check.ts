import type { ConceptCheckData } from "../../../lesson-step-types";

export const conceptCheck = {
  type: "concept-check",
  slug: "check-meaning",
  label: "Check meaning",
  instruction:
    "Check the meaning. Choose the answer that matches the situation.",
  questions: [
    {
      context: "The bank is across from the supermarket.",
      question: "Where is the bank?",
      options: [
        "On the same side",
        "On the opposite side",
        "Behind the supermarket",
      ],
      answer: "On the opposite side",
    },
    {
      context: "The post office is between the bank and the coffee shop.",
      question: "Where is the post office?",
      options: [
        "Next to the bank only",
        "Across from both places",
        "In the middle of two places",
      ],
      answer: "In the middle of two places",
    },
    {
      context: "The bookstore is ___ Pine Street.",
      question: "Which word completes the sentence?",
      options: ["in", "on", "at"],
      answer: "on",
    },
    {
      context:
        "The drugstore is next to the bookstore. The bank is across from the supermarket.",
      question: "Which place is directly beside another place?",
      options: ["The drugstore", "The bank", "The supermarket"],
      answer: "The drugstore",
    },
  ],
} satisfies ConceptCheckData;
