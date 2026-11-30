import type { ConceptCheckData } from "../../../lesson-step-types";

export const conceptCheck = {
  type: "concept-check",
  slug: "check-meaning",
  label: "Check meaning",
  instruction: "Check the meaning. Choose the answer that matches the sentence.",
  questions: [
    {
      context: "Completing my degree while working full time is my proudest achievement.",
      question: "Is completing the degree the subject of the sentence?",
      options: ["Yes", "No"],
      answer: "Yes",
    },
    {
      context: "Leading a team through a difficult transition taught me resilience.",
      question: "Did the experience teach the speaker something?",
      options: ["Yes", "No"],
      answer: "Yes",
    },
    {
      context: "I have managed to make a living with my music.",
      question: "Is the accomplishment connected to the present?",
      options: ["Yes", "No"],
      answer: "Yes",
    },
    {
      context: "I haven’t been able to achieve many of my goals yet.",
      question: "Has the speaker achieved those goals?",
      options: ["Yes", "No"],
      answer: "No",
    },
  ],
} satisfies ConceptCheckData;
