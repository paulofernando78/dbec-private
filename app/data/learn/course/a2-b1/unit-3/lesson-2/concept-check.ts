import type { ConceptCheckData } from "../../../lesson-step-types";

export const conceptCheck = {
  type: "concept-check",
  slug: "check-meaning",
  label: "Check meaning",
  instruction:
    "Check the meaning. Choose the answer that matches the situation.",
  questions: [
    {
      context: "I wish I had a place of my own.",
      question: "What is true now?",
      options: [
        "The speaker owns a flat",
        "The speaker is buying a flat",
        "The speaker lives with other people",
      ],
      answer: "The speaker lives with other people",
    },
    {
      context: "I wish my job were less stressful.",
      question: "What does the speaker want?",
      options: [
        "A job with more responsibility",
        "A calmer job",
        "A job closer to home",
      ],
      answer: "A calmer job",
    },
    {
      context:
        "My roommates won’t clean the kitchen. I wish they ___ it more often.",
      question: "Which words complete the sentence?",
      options: ["would clean", "will clean", "clean"],
      answer: "would clean",
    },
    {
      context: "You want another person to change a habit.",
      question: "Which sentence expresses that?",
      options: [
        "I wish I cleaned the kitchen more often.",
        "I wish they would clean the kitchen more often.",
        "I wish they cleaned the kitchen yesterday.",
      ],
      answer: "I wish they would clean the kitchen more often.",
    },
  ],
} satisfies ConceptCheckData;
