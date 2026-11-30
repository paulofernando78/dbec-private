import type { ConceptCheckData } from "../../../lesson-step-types";

export const conceptCheck = {
  type: "concept-check",
  slug: "check-meaning",
  label: "Check meaning",
  instruction: "Check the meaning. Choose the answer that matches the sentence.",
  questions: [
    {
      context: "I should have asked more questions.",
      question: "Did the speaker ask enough questions?",
      options: ["Yes", "No"],
      answer: "No",
    },
    {
      context: "If I’d understood the risks, I would have planned differently.",
      question: "Did the speaker understand the risks at that time?",
      options: ["Yes", "No"],
      answer: "No",
    },
    {
      context: "I wish I had studied abroad for a semester.",
      question: "Is the speaker happy with the past?",
      options: ["Yes", "No"],
      answer: "No",
    },
    {
      context: "If she had asked for advice, she might have made a different choice.",
      question: "Did she ask for advice?",
      options: ["Yes", "No"],
      answer: "No",
    },
  ],
} satisfies ConceptCheckData;
