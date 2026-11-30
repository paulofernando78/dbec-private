import type { ConceptCheckData } from "../../../lesson-step-types";

export const conceptCheck = {
  type: "concept-check",
  slug: "check-meaning",
  label: "Check meaning",
  instruction:
    "Check the meaning. Choose the answer that matches the situation.",
  questions: [
    {
      context: "A: What’s Eva doing? B: She’s sleeping.",
      question: "What is Eva doing now?",
      options: ["She’s sleeping.", "She’s working.", "She’s studying."],
      answer: "She’s sleeping.",
    },
    {
      context: "A: What are Mia and Leo doing? B: They’re watching TV at home.",
      question: "What are Mia and Leo doing?",
      options: [
        "They’re having lunch.",
        "They’re watching TV.",
        "They’re working.",
      ],
      answer: "They’re watching TV.",
    },
    {
      context: "make → ___",
      question: "Which word is correct?",
      options: ["makeing", "makking", "making"],
      answer: "making",
    },
    {
      context: "You want to know Ben’s activity right now.",
      question: "Which question do you ask?",
      options: [
        "What do you do?",
        "What are you doing?",
        "What you are doing?",
      ],
      answer: "What are you doing?",
    },
  ],
} satisfies ConceptCheckData;
