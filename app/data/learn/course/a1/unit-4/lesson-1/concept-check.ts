import type { ConceptCheckData } from "../../../lesson-step-types";

export const conceptCheck = {
  type: "concept-check",
  slug: "check-meaning",
  label: "Check meaning",
  instruction:
    "Check the meaning. Choose the answer that matches the situation.",
  questions: [
    {
      context: "A: Whose gloves are these? B: They’re Laura’s.",
      question: "Who owns the gloves?",
      options: ["Eric", "Laura", "Ana"],
      answer: "Laura",
    },
    {
      context: "This is Eva’s bag. This bag is hers.",
      question: "Who owns the bag?",
      options: ["Eva", "Ben", "Tom"],
      answer: "Eva",
    },
    {
      context: "These are my shoes. They’re ___.",
      question: "Which word completes the sentence?",
      options: ["my", "me", "mine"],
      answer: "mine",
    },
    {
      context:
        "You want to say the scarf belongs to you and you name the scarf.",
      question: "Which sentence is correct?",
      options: [
        "This is mine scarf.",
        "This is my scarf.",
        "This scarf is my.",
      ],
      answer: "This is my scarf.",
    },
  ],
} satisfies ConceptCheckData;
