import type { ConceptCheckData } from "../../../lesson-step-types";

export const conceptCheck = {
  type: "concept-check",
  slug: "check-meaning",
  label: "Check meaning",
  instruction:
    "Check the meaning. Choose the answer that matches the situation.",
  questions: [
    {
      context: "There’s a large sofa in the living room.",
      question: "How many sofas are there?",
      options: ["Two sofas", "Three sofas", "One sofa"],
      answer: "One sofa",
    },
    {
      context: "There aren’t any lamps in that room.",
      question: "What does this mean?",
      options: [
        "There are no lamps",
        "There are two lamps",
        "There is one lamp",
      ],
      answer: "There are no lamps",
    },
    {
      context: "___ two beds in the children’s room.",
      question: "Which words complete the sentence?",
      options: ["There is", "There are", "Is there"],
      answer: "There are",
    },
    {
      context: "You talk about one desk in the bedroom.",
      question: "Which sentence is correct?",
      options: [
        "There are a desk in the bedroom.",
        "There is a desk in the bedroom.",
        "There isn’t a desk in the bedroom.",
      ],
      answer: "There is a desk in the bedroom.",
    },
  ],
} satisfies ConceptCheckData;
