import type { ConceptCheckData } from "../../../lesson-step-types";

export const conceptCheck = {
  type: "concept-check",
  slug: "check-meaning",
  label: "Check meaning",
  instruction:
    "Check the meaning. Choose the answer that matches the situation.",
  questions: [
    {
      context: "I have a bad cold and a cough. — Rest at home today.",
      question: "What is the friend telling the person to do?",
      options: ["Go to work", "Rest at home", "Exercise outside"],
      answer: "Rest at home",
    },
    {
      context: "Don’t go to work today.",
      question: "What does the speaker want the person to do?",
      options: ["Go to work", "Take the bus", "Stay home"],
      answer: "Stay home",
    },
    {
      context: "___ exercise with a fever.",
      question: "Which word completes the advice?",
      options: ["Not", "Don’t", "Doesn’t"],
      answer: "Don’t",
    },
    {
      context: "Drink warm tea. — Don’t drink cold water.",
      question: "Which sentence tells someone not to do something?",
      options: [
        "Don’t drink cold water.",
        "Drink warm tea.",
        "Take your medicine.",
      ],
      answer: "Don’t drink cold water.",
    },
  ],
} satisfies ConceptCheckData;
