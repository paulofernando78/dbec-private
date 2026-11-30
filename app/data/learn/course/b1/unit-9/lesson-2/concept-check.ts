import type { ConceptCheckData } from "../../../lesson-step-types";

export const conceptCheck = {
  type: "concept-check",
  slug: "check-meaning",
  label: "Check meaning",
  instruction: "Check the meaning. Choose the answer that matches the sentence.",
  questions: [
    {
      context: "We need to come up with a solution.",
      question: "Does come up with mean create or reject?",
      options: ["Create", "Reject"],
      answer: "Create",
    },
    {
      context: "We should cut down on meetings.",
      question: "Does this mean increase or reduce the meetings?",
      options: ["Increase", "Reduce"],
      answer: "Reduce",
    },
    {
      context: "We need to look into affordable options.",
      question: "Does look into mean investigate?",
      options: ["Yes", "No"],
      answer: "Yes",
    },
    {
      context: "Have you thought about asking your friends to introduce you around?",
      question: "Is this a suggestion?",
      options: ["Yes", "No"],
      answer: "Yes",
    },
  ],
} satisfies ConceptCheckData;
