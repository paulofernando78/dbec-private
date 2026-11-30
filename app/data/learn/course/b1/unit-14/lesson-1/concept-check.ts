import type { ConceptCheckData } from "../../../lesson-step-types";

export const conceptCheck = {
  type: "concept-check",
  slug: "check-meaning",
  label: "Check meaning",
  instruction: "Check the meaning. Choose the answer that matches the sentence.",
  questions: [
    {
      context: "The materials are inspected.",
      question: "Is the process more important than the inspector?",
      options: ["Yes", "No"],
      answer: "Yes",
    },
    {
      context: "After the parts are assembled, the product is tested.",
      question: "Which happens first?",
      options: ["Assembly", "Testing"],
      answer: "Assembly",
    },
    {
      context: "The drawings might be changed ten times.",
      question: "Is the focus the drawings or the artist?",
      options: ["The drawings", "The artist"],
      answer: "The drawings",
    },
    {
      context: "The characters have to be drawn just right.",
      question: "Do the characters draw themselves?",
      options: ["Yes", "No"],
      answer: "No",
    },
  ],
} satisfies ConceptCheckData;
