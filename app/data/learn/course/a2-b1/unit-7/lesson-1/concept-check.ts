import type { ConceptCheckData } from "../../../lesson-step-types";

export const conceptCheck = {
  type: "concept-check",
  slug: "check-meaning",
  label: "Check meaning",
  instruction:
    "Check the meaning. Choose the answer that matches the situation.",
  questions: [
    {
      context: "I use my smartwatch to track workouts.",
      question: "What is the purpose of the smartwatch?",
      options: [
        "To track workouts",
        "To store phone numbers",
        "To take photos",
      ],
      answer: "To track workouts",
    },
    {
      context: "A tablet is great ___ digital magazines.",
      question: "Which words complete the sentence?",
      options: ["to read", "for reading", "for read"],
      answer: "for reading",
    },
    {
      context: "I use this wireless speaker ___ to podcasts.",
      question: "Which words complete the sentence?",
      options: ["for listening", "to listening", "to listen"],
      answer: "to listen",
    },
    {
      context:
        "You want to describe a suitable use of the speaker, not one action you did yesterday.",
      question: "Which sentence fits?",
      options: [
        "I use it to listen to podcasts.",
        "It’s perfect for listening to podcasts.",
        "I listened to a podcast yesterday.",
      ],
      answer: "It’s perfect for listening to podcasts.",
    },
  ],
} satisfies ConceptCheckData;
