import type { ConceptCheckData } from "../../../lesson-step-types";

export const conceptCheck = {
  type: "concept-check",
  slug: "check-meaning",
  label: "Check meaning",
  instruction:
    "Check the meaning. Choose the answer that matches the situation.",
  questions: [
    {
      context: "Could you tell me where the nearest ATM is?",
      question: "What does the speaker want?",
      options: [
        "To give directions",
        "To get information politely",
        "To offer help",
      ],
      answer: "To get information politely",
    },
    {
      context:
        "A: Do you know what time the bookstore opens? B: It opens at nine.",
      question: "What is A asking about?",
      options: [
        "When the bookstore opens",
        "Where the bookstore is",
        "How big the bookstore is",
      ],
      answer: "When the bookstore opens",
    },
    {
      context: "Do you know ___? (the buses run)",
      question: "Which words complete the question?",
      options: [
        "how often do the buses run",
        "how often runs the buses",
        "how often the buses run",
      ],
      answer: "how often the buses run",
    },
    {
      context: "You are asking a stranger in a hotel lobby.",
      question: "Which question is more polite?",
      options: [
        "Where is the elevator?",
        "Could you tell me where the elevator is?",
        "Tell me where is the elevator.",
      ],
      answer: "Could you tell me where the elevator is?",
    },
  ],
} satisfies ConceptCheckData;
