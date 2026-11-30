import type { ConceptCheckData } from "../../../lesson-step-types";

export const conceptCheck = {
  type: "concept-check",
  slug: "check-meaning",
  label: "Check meaning",
  instruction: "Check the meaning. Choose the answer that matches the sentence.",
  questions: [
    {
      context: "The console was released during the 1970s.",
      question: "Does during answer when or how long?",
      options: ["When", "How long"],
      answer: "When",
    },
    {
      context: "The Beatles were together for 10 years.",
      question: "Does for answer when or how long?",
      options: ["When", "How long"],
      answer: "How long",
    },
    {
      context: "Washington, D.C., has been the capital since 1800.",
      question: "Does since connect a past point to now?",
      options: ["Yes", "No"],
      answer: "Yes",
    },
    {
      context: "The console became an overnight sensation.",
      question: "Does this describe a short period of great success?",
      options: ["Yes", "No"],
      answer: "Yes",
    },
  ],
} satisfies ConceptCheckData;
