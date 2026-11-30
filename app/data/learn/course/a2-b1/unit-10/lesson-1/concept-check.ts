import type { ConceptCheckData } from "../../../lesson-step-types";

export const conceptCheck = {
  type: "concept-check",
  slug: "check-meaning",
  label: "Check meaning",
  instruction:
    "Check the meaning. Choose the answer that matches the situation.",
  questions: [
    {
      context: "A: I enjoy organizing events. B: So do I.",
      question: "What does B mean?",
      options: [
        "B also enjoys organizing events.",
        "B organizes events, but doesn’t enjoy it.",
        "B wants A to organize the events alone.",
      ],
      answer: "B also enjoys organizing events.",
    },
    {
      context: "A: I can’t stand sitting in long meetings. B: Neither can I.",
      question: "What does B mean?",
      options: [
        "B doesn’t mind long meetings.",
        "B likes long meetings.",
        "B also dislikes sitting in long meetings.",
      ],
      answer: "B also dislikes sitting in long meetings.",
    },
    {
      context: "I’m good at ___ new procedures.",
      question: "Which word completes the sentence?",
      options: ["explain", "explaining", "to explain"],
      answer: "explaining",
    },
    {
      context:
        "A says: I’m not interested in managing the budget. You are interested, and you want to say so.",
      question: "Which response is appropriate?",
      options: ["Neither am I.", "So am I.", "Well, I am."],
      answer: "Well, I am.",
    },
  ],
} satisfies ConceptCheckData;
