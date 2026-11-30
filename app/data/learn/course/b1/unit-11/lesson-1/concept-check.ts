import type { ConceptCheckData } from "../../../lesson-step-types";

export const conceptCheck = {
  type: "concept-check",
  slug: "check-meaning",
  label: "Check meaning",
  instruction: "Check the meaning. Choose the answer that matches the sentence.",
  questions: [
    {
      context: "Before I graduated, I had never worked.",
      question: "Did the speaker work before graduating?",
      options: ["Yes", "No"],
      answer: "No",
    },
    {
      context: "By the time I went to college, I had already lived away from home.",
      question: "Did the speaker move out before college?",
      options: ["Yes", "No"],
      answer: "Yes",
    },
    {
      context: "As soon as I got my bank account, I started to be more responsible.",
      question: "Did the second action follow immediately?",
      options: ["Yes", "No"],
      answer: "Yes",
    },
    {
      context: "Until I moved to Alaska, I had never been away from home.",
      question: "Did the situation change when the speaker moved?",
      options: ["Yes", "No"],
      answer: "Yes",
    },
  ],
} satisfies ConceptCheckData;
