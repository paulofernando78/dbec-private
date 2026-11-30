import type { ConceptCheckData } from "../../../lesson-step-types";

export const conceptCheck = {
  type: "concept-check",
  slug: "check-meaning",
  label: "Check meaning",
  instruction:
    "Check the meaning. Choose the answer that matches the situation.",
  questions: [
    {
      context: "A: Would you mind closing the window? B: No, not at all.",
      question: "What does B mean?",
      options: [
        "B refuses to close the window.",
        "B wants A to close the window.",
        "B is happy to close the window.",
      ],
      answer: "B is happy to close the window.",
    },
    {
      context: "Would you mind ___ the television down, please?",
      question: "Which word completes the request?",
      options: ["turn", "turning", "to turn"],
      answer: "turning",
    },
    {
      context: "Would you mind ___ your bike in the hall? It blocks the door.",
      question: "Which words complete the request?",
      options: ["not leaving", "not to leave", "don’t leave"],
      answer: "not leaving",
    },
    {
      context:
        "You want to ask a roommate to move their shoes in the softest, most indirect way.",
      question: "Which request is the most indirect?",
      options: [
        "Could you move your shoes away from the doorway?",
        "Would you mind moving your shoes away from the doorway?",
        "Move your shoes away from the doorway.",
      ],
      answer: "Would you mind moving your shoes away from the doorway?",
    },
  ],
} satisfies ConceptCheckData;
