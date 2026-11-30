import type { ConceptCheckData } from "../../../lesson-step-types";

export const conceptCheck = {
  type: "concept-check",
  slug: "check-meaning",
  label: "Check meaning",
  instruction:
    "Check the meaning. Choose the answer that matches the situation.",
  questions: [
    {
      context: "What do you do? — I’m a chef.",
      question: "What is the question about?",
      options: ["A home", "A job", "A hobby"],
      answer: "A job",
    },
    {
      context: "Where does he work? — At a hotel.",
      question: "What does the answer tell us?",
      options: ["His job", "His age", "His workplace"],
      answer: "His workplace",
    },
    {
      context: "What ___ she do? — She’s a nurse.",
      question: "Which word completes the question?",
      options: ["does", "do", "is"],
      answer: "does",
    },
    {
      context: "You want to know the place where a person works.",
      question: "Which question do you ask?",
      options: ["What do you do?", "How do you like it?", "Where do you work?"],
      answer: "Where do you work?",
    },
  ],
} satisfies ConceptCheckData;
