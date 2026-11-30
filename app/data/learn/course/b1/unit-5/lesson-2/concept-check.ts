import type { ConceptCheckData } from "../../../lesson-step-types";

export const conceptCheck = {
  type: "concept-check",
  slug: "check-meaning",
  label: "Check meaning",
  instruction: "Check the meaning. Choose the answer that matches the sentence.",
  questions: [
    {
      context: "When you visit someone, it’s the custom to bring a small gift.",
      question: "Is the visit expected or only possible?",
      options: ["Expected", "Only possible"],
      answer: "Expected",
    },
    {
      context: "You aren’t supposed to arrive early.",
      question: "Is arriving early a good idea?",
      options: ["Yes", "No"],
      answer: "No",
    },
    {
      context: "If you bring a guest, it’s not acceptable to bring them without asking.",
      question: "Is asking the host optional?",
      options: ["Yes", "No"],
      answer: "No",
    },
    {
      context: "If they remove their shoes, you should remove yours, too.",
      question: "Is removing the shoes a condition or a custom?",
      options: ["A condition", "A custom"],
      answer: "A condition",
    },
  ],
} satisfies ConceptCheckData;
