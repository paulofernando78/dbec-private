import type { ConceptCheckData } from "../../../lesson-step-types";

export const conceptCheck = {
  type: "concept-check",
  slug: "check-meaning",
  label: "Check meaning",
  instruction:
    "Check the meaning. Choose the answer that matches the situation.",
  questions: [
    {
      context: "A: Are you from Bogotá? B: No, I’m not. I’m from Quito.",
      question: "Which city is B from?",
      options: ["Bogotá", "Quito", "Madrid"],
      answer: "Quito",
    },
    {
      context: "I’m Brazilian. — I’m not Colombian.",
      question: "What is the speaker’s nationality?",
      options: ["Brazilian", "Colombian", "Argentinian"],
      answer: "Brazilian",
    },
    {
      context: "___ from Spain. (He)",
      question: "Which words complete the sentence?",
      options: ["She’s", "He’s", "He are"],
      answer: "He’s",
    },
    {
      context: "You want to know a new friend’s city.",
      question: "Which question do you ask?",
      options: [
        "Are you from Bogotá?",
        "Is she from Bogotá?",
        "Where are you from?",
      ],
      answer: "Where are you from?",
    },
  ],
} satisfies ConceptCheckData;
