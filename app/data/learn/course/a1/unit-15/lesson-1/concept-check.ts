import type { ConceptCheckData } from "../../../lesson-step-types";

export const conceptCheck = {
  type: "concept-check",
  slug: "check-meaning",
  label: "Check meaning",
  instruction:
    "Check the meaning. Choose the answer that matches the situation.",
  questions: [
    {
      context: "I was born in Recife, but my parents were born in Fortaleza.",
      question: "Where were the parents born?",
      options: ["In a small town.", "In Fortaleza.", "In Recife."],
      answer: "In Fortaleza.",
    },
    {
      context: "My father ___ a doctor ten years ago.",
      question: "Which word completes the sentence?",
      options: ["were", "is", "was"],
      answer: "was",
    },
    {
      context:
        "A: Was your mother a teacher? B: Yes, she was. She was a teacher for thirty years.",
      question: "What was the mother’s job?",
      options: ["A teacher.", "A doctor.", "A farmer."],
      answer: "A teacher.",
    },
    {
      context: "I am at home today.",
      question: "Which sentence is about the past?",
      options: [
        "I am at home today.",
        "I was at home yesterday.",
        "I am at home tomorrow.",
      ],
      answer: "I was at home yesterday.",
    },
  ],
} satisfies ConceptCheckData;
