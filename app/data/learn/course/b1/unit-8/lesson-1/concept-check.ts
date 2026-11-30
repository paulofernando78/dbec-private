import type { ConceptCheckData } from "../../../lesson-step-types";

export const conceptCheck = {
  type: "concept-check",
  slug: "check-meaning",
  label: "Check meaning",
  instruction: "Check the meaning. Choose the answer that matches the sentence.",
  questions: [
    {
      context: "I’d rather work from home than commute.",
      question: "Which does the speaker prefer?",
      options: ["Working from home", "Commuting"],
      answer: "Working from home",
    },
    {
      context: "I’d prefer not to decide until tomorrow.",
      question: "Does the speaker want to decide now?",
      options: ["Yes", "No"],
      answer: "No",
    },
    {
      context: "Would you rather lead the discussion or take notes?",
      question: "Is the speaker asking about a preference?",
      options: ["Yes", "No"],
      answer: "Yes",
    },
    {
      context: "I’d rather not take either.",
      question: "Does the speaker want one of the two options?",
      options: ["Yes", "No"],
      answer: "No",
    },
  ],
} satisfies ConceptCheckData;
