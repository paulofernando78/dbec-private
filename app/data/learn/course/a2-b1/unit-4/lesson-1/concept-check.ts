import type { ConceptCheckData } from "../../../lesson-step-types";

export const conceptCheck = {
  type: "concept-check",
  slug: "check-meaning",
  label: "Check meaning",
  instruction:
    "Check the meaning. Choose the answer that matches the situation.",
  questions: [
    {
      context:
        "A: Have you ever visited a volcano? B: Yes, I have. I climbed one in Costa Rica three years ago.",
      question: "Which part asks about experience in general?",
      options: [
        "I climbed one in Costa Rica three years ago.",
        "Have you ever visited a volcano?",
        "Three years ago.",
      ],
      answer: "Have you ever visited a volcano?",
    },
    {
      context:
        "A: Did you enjoy the trip? B: Yes, I did. The views were incredible.",
      question: "Why does A use Did you enjoy?",
      options: [
        "To ask about a specific past trip",
        "To ask about a future trip",
        "To ask about a habit",
      ],
      answer: "To ask about a specific past trip",
    },
    {
      context: "I ___ a photography workshop last summer.",
      question: "Which words complete the sentence?",
      options: ["have joined", "have join", "joined"],
      answer: "joined",
    },
    {
      context: "You are telling a friend about your holiday in 2024.",
      question: "Which sentence is correct?",
      options: [
        "I have visited Lisbon in 2024.",
        "I visited Lisbon in 2024.",
        "I visit Lisbon in 2024.",
      ],
      answer: "I visited Lisbon in 2024.",
    },
  ],
} satisfies ConceptCheckData;
