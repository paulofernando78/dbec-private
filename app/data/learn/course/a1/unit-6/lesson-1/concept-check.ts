import type { ConceptCheckData } from "../../../lesson-step-types";

export const conceptCheck = {
  type: "concept-check",
  slug: "check-meaning",
  label: "Check meaning",
  instruction:
    "Check the meaning. Choose the answer that matches the situation.",
  questions: [
    {
      context: "I take the train. I don’t take the bus.",
      question: "How does the speaker travel to work?",
      options: ["By train", "By bus", "By car"],
      answer: "By train",
    },
    {
      context: "She goes by bus. She doesn’t drive.",
      question: "How does she travel?",
      options: ["She drives.", "She takes the bus.", "She walks."],
      answer: "She takes the bus.",
    },
    {
      context: "He ___ his bike to school.",
      question: "Which word completes the sentence?",
      options: ["ride", "riding", "rides"],
      answer: "rides",
    },
    {
      context: "Luis’s wife never drives.",
      question: "Which sentence is correct?",
      options: ["She doesn’t drive.", "She don’t drive.", "She isn’t drive."],
      answer: "She doesn’t drive.",
    },
  ],
} satisfies ConceptCheckData;
