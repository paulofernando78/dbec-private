import type { ConceptCheckData } from "../../../lesson-step-types";

export const conceptCheck = {
  type: "concept-check",
  slug: "check-meaning",
  label: "Check meaning",
  instruction: "Check the meaning. Choose the answer that matches the sentence.",
  questions: [
    {
      context: "I like people who have a good sense of humor.",
      question: "Who does who refer to?",
      options: ["The people", "The speaker"],
      answer: "The people",
    },
    {
      context: "I want someone who I can have fun with.",
      question: "Is who the subject or the object of the relative clause?",
      options: ["The subject", "The object"],
      answer: "The object",
    },
    {
      context: "I’d like someone (who) I can talk to easily.",
      question: "Can you leave out who in this sentence?",
      options: ["Yes", "No"],
      answer: "Yes",
    },
    {
      context: "I like people that aren’t too serious.",
      question: "Does that describe a person here?",
      options: ["Yes", "No"],
      answer: "Yes",
    },
  ],
} satisfies ConceptCheckData;
