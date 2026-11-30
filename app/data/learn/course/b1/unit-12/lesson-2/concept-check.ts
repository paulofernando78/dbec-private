import type { ConceptCheckData } from "../../../lesson-step-types";

export const conceptCheck = {
  type: "concept-check",
  slug: "check-meaning",
  label: "Check meaning",
  instruction: "Check the meaning. Choose the answer that matches the sentence.",
  questions: [
    {
      context: "The event was postponed because the venue was unavailable.",
      question: "Does because introduce the cause?",
      options: ["Yes", "No"],
      answer: "Yes",
    },
    {
      context: "The main reason for the delay was a technical problem.",
      question: "Did the technical problem cause the delay?",
      options: ["Yes", "No"],
      answer: "Yes",
    },
    {
      context: "It is popular because of the trendy people.",
      question: "Does because of come before a noun phrase?",
      options: ["Yes", "No"],
      answer: "Yes",
    },
    {
      context: "Since the café is small, it cannot serve many customers.",
      question: "Does since introduce a reason here?",
      options: ["Yes", "No"],
      answer: "Yes",
    },
  ],
} satisfies ConceptCheckData;
