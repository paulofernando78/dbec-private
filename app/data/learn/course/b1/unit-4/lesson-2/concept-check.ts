import type { ConceptCheckData } from "../../../lesson-step-types";

export const conceptCheck = {
  type: "concept-check",
  slug: "check-meaning",
  label: "Check meaning",
  instruction: "Check the meaning. Choose the answer that matches the sentence.",
  questions: [
    {
      context: "The concert had started before we arrived.",
      question: "Which happened first?",
      options: ["The concert started", "We arrived"],
      answer: "The concert started",
    },
    {
      context: "She realized she had left the tickets at home.",
      question: "Did leaving the tickets happen before the realization?",
      options: ["Yes", "No"],
      answer: "Yes",
    },
    {
      context: "By the time the police arrived, the thief had disappeared.",
      question: "Had the thief disappeared before the police arrived?",
      options: ["Yes", "No"],
      answer: "Yes",
    },
    {
      context: "I had never seen the venue so crowded before.",
      question: "Was this the first time the speaker saw it so crowded?",
      options: ["Yes", "No"],
      answer: "Yes",
    },
  ],
} satisfies ConceptCheckData;
