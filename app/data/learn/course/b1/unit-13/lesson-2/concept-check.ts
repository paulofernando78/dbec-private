import type { ConceptCheckData } from "../../../lesson-step-types";

export const conceptCheck = {
  type: "concept-check",
  slug: "check-meaning",
  label: "Check meaning",
  instruction: "Check the meaning. Choose the answer that matches the sentence.",
  questions: [
    {
      context: "They should have prepared a backup plan.",
      question: "Did they prepare one?",
      options: ["Yes", "No"],
      answer: "No",
    },
    {
      context: "They could have warned visitors about the closure.",
      question: "Was warning the visitors possible?",
      options: ["Yes", "No"],
      answer: "Yes",
    },
    {
      context: "I would have added more signs near the entrance.",
      question: "Did the speaker add the signs?",
      options: ["Yes", "No"],
      answer: "No",
    },
    {
      context: "He shouldn’t have used your car.",
      question: "Was using the car a good idea?",
      options: ["Yes", "No"],
      answer: "No",
    },
  ],
} satisfies ConceptCheckData;
