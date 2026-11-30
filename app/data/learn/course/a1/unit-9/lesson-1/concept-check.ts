import type { ConceptCheckData } from "../../../lesson-step-types";

export const conceptCheck = {
  type: "concept-check",
  slug: "check-meaning",
  label: "Check meaning",
  instruction:
    "Check the meaning. Choose the answer that matches the situation.",
  questions: [
    {
      context: "Do we need any onions? — Yes. Let’s get some onions.",
      question: "How many onions do they want?",
      options: ["One onion", "More than one onion", "No onions"],
      answer: "More than one onion",
    },
    {
      context: "We don’t need any milk.",
      question: "What does this mean?",
      options: [
        "They need some milk",
        "They need a lot of milk",
        "They don’t need milk",
      ],
      answer: "They don’t need milk",
    },
    {
      context: "Do we need ___ rice? — Yes. Let’s get some rice.",
      question: "Which word completes the question?",
      options: ["any", "a", "an"],
      answer: "any",
    },
    {
      context: "Some foods use a or an. Some foods do not.",
      question: "Which sentence is correct?",
      options: ["We need a rice.", "We need a carrot.", "We need a onions."],
      answer: "We need a carrot.",
    },
  ],
} satisfies ConceptCheckData;
