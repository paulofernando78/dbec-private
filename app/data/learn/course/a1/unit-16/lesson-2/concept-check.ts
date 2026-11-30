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
        "A: Do you want to go to a concert on Saturday? B: I’d like to, but I have to work.",
      question: "What does B say?",
      options: [
        "B accepts the invitation.",
        "B declines the invitation.",
        "B asks a question.",
      ],
      answer: "B declines the invitation.",
    },
    {
      context: "Would you like ___ lunch on Sunday?",
      question: "Which word completes the question?",
      options: ["have", "having", "to have"],
      answer: "to have",
    },
    {
      context: "A: Would you like to have lunch with me? B: Yes, I’d love to.",
      question: "How does B answer?",
      options: ["B accepts happily.", "B says no politely.", "B is not sure."],
      answer: "B accepts happily.",
    },
    {
      context: "You want to invite your teacher to lunch.",
      question: "Which invitation is more polite and formal?",
      options: [
        "Do you want to have lunch?",
        "Would you like to have lunch?",
        "Do you have lunch?",
      ],
      answer: "Would you like to have lunch?",
    },
  ],
} satisfies ConceptCheckData;
