import type { ConceptCheckData } from "../../../lesson-step-types";

export const conceptCheck = {
  type: "concept-check",
  slug: "check-meaning",
  label: "Check meaning",
  instruction:
    "Check the meaning. Choose the answer that matches the situation.",
  questions: [
    {
      context: "How do I get to Times Square? — Walk up Broadway.",
      question: "What does the second speaker give?",
      options: ["A price", "A direction", "A time"],
      answer: "A direction",
    },
    {
      context: "Turn left on 46th Street. Times Square is on the right.",
      question: "Where is Times Square after the turn?",
      options: ["On the left", "Straight ahead", "On the right"],
      answer: "On the right",
    },
    {
      context: "___ up Broadway for two blocks.",
      question: "Which word completes the direction?",
      options: ["Walk", "Walking", "To walk"],
      answer: "Walk",
    },
    {
      context: "Turn right on 59th Street. Central Park is on the left.",
      question: "Which sentence tells you to change direction?",
      options: [
        "Central Park is on the left.",
        "Turn right on 59th Street.",
        "It’s about ten minutes.",
      ],
      answer: "Turn right on 59th Street.",
    },
  ],
} satisfies ConceptCheckData;
