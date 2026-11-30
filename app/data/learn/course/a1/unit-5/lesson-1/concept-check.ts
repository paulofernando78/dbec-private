import type { ConceptCheckData } from "../../../lesson-step-types";

export const conceptCheck = {
  type: "concept-check",
  slug: "check-meaning",
  label: "Check meaning",
  instruction:
    "Check the meaning. Choose the answer that matches the situation.",
  questions: [
    {
      context: "It’s seven o’clock.",
      question: "What time is it?",
      options: ["7:00", "6:30", "7:15"],
      answer: "7:00",
    },
    {
      context: "It’s 7:00 in the evening.",
      question: "Which sentence is correct?",
      options: ["It’s seven A.M.", "It’s seven P.M.", "It’s seven noon."],
      answer: "It’s seven P.M.",
    },
    {
      context: "It’s seven ___.",
      question: "Which word completes the sentence?",
      options: ["hour", "clock", "o’clock"],
      answer: "o’clock",
    },
    {
      context: "It is 12:00 at night.",
      question: "What do we say?",
      options: ["It’s noon.", "It’s midnight.", "It’s morning."],
      answer: "It’s midnight.",
    },
  ],
} satisfies ConceptCheckData;
