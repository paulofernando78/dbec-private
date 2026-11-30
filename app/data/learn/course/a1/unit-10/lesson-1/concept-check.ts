import type { ConceptCheckData } from "../../../lesson-step-types";

export const conceptCheck = {
  type: "concept-check",
  slug: "check-meaning",
  label: "Check meaning",
  instruction:
    "Check the meaning. Choose the answer that matches the situation.",
  questions: [
    {
      context: "What sports do you play? — I play tennis and volleyball.",
      question: "What does the question ask about?",
      options: [
        "Sports the person watches",
        "Sports the person plays",
        "The place the person plays",
      ],
      answer: "Sports the person plays",
    },
    {
      context: "How often do you practice? — Three times a week.",
      question: "What does the answer tell us?",
      options: ["The place", "The time of day", "How many times"],
      answer: "How many times",
    },
    {
      context: "What time ___ you start? — At seven thirty.",
      question: "Which word completes the question?",
      options: ["does", "do", "is"],
      answer: "do",
    },
    {
      context: "You want to know the days when a person practices.",
      question: "Which question do you ask?",
      options: [
        "How often do you practice?",
        "Where do you practice?",
        "When do you practice?",
      ],
      answer: "When do you practice?",
    },
  ],
} satisfies ConceptCheckData;
