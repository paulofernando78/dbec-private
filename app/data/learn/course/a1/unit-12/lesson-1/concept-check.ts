import type { ConceptCheckData } from "../../../lesson-step-types";

export const conceptCheck = {
  type: "concept-check",
  slug: "check-meaning",
  label: "Check meaning",
  instruction:
    "Check the meaning. Choose the answer that matches the situation.",
  questions: [
    {
      context: "What’s the matter? — I have a cold.",
      question: "What is the problem?",
      options: ["A fever", "A cold", "A toothache"],
      answer: "A cold",
    },
    {
      context: "How do you feel? — I feel fantastic.",
      question: "Is the person well or sick?",
      options: ["Well", "Sick", "Tired"],
      answer: "Well",
    },
    {
      context: "I ___ a fever.",
      question: "Which word completes the sentence?",
      options: ["has", "am", "have"],
      answer: "have",
    },
    {
      context: "I have a cold. — I feel awful.",
      question: "Which sentence names a health problem?",
      options: ["I feel awful.", "I have a cold.", "I feel better now."],
      answer: "I have a cold.",
    },
  ],
} satisfies ConceptCheckData;
