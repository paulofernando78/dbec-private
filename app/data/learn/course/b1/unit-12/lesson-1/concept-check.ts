import type { ConceptCheckData } from "../../../lesson-step-types";

export const conceptCheck = {
  type: "concept-check",
  slug: "check-meaning",
  label: "Check meaning",
  instruction: "Check the meaning. Choose the answer that matches the sentence.",
  questions: [
    {
      context: "To succeed, you need to remain adaptable.",
      question: "Does to succeed express purpose?",
      options: ["Yes", "No"],
      answer: "Yes",
    },
    {
      context: "For an app to succeed, it has to be easy to use.",
      question: "Who or what needs to succeed?",
      options: ["The app", "The user"],
      answer: "The app",
    },
    {
      context: "In order to finance a business, get a bank loan.",
      question: "Does in order to introduce a purpose?",
      options: ["Yes", "No"],
      answer: "Yes",
    },
    {
      context: "Successful professionals may be knowledgeable.",
      question: "Is knowledgeable a quality?",
      options: ["Yes", "No"],
      answer: "Yes",
    },
  ],
} satisfies ConceptCheckData;
