import type { ConceptCheckData } from "../../../lesson-step-types";

export const conceptCheck = {
  type: "concept-check",
  slug: "check-meaning",
  label: "Check meaning",
  instruction:
    "Check the meaning. Choose the answer that matches the situation.",
  questions: [
    {
      context: "A: Who’s that? B: She’s my cousin.",
      question: "Who is the woman?",
      options: ["Pedro’s cousin", "Pedro’s sister", "Pedro’s friend"],
      answer: "Pedro’s cousin",
    },
    {
      context: "A: What’s she like? B: She’s friendly and quiet.",
      question: "What does B describe?",
      options: ["Camila’s age", "Camila’s personality", "Camila’s city"],
      answer: "Camila’s personality",
    },
    {
      context: "___ is she? — She’s twenty-four.",
      question: "Which words complete the question?",
      options: ["How old", "How many", "What old"],
      answer: "How old",
    },
    {
      context: "You want to know Camila’s age.",
      question: "Which question do you ask?",
      options: ["What’s she like?", "Who’s that?", "How old is she?"],
      answer: "How old is she?",
    },
  ],
} satisfies ConceptCheckData;
