import type { ConceptCheckData } from "../../../lesson-step-types";

export const conceptCheck = {
  type: "concept-check",
  slug: "check-meaning",
  label: "Check meaning",
  instruction:
    "Check the meaning. Choose the answer that matches the situation.",
  questions: [
    {
      context: "Do you live in a house?",
      question: "What is the person asking about?",
      options: [
        "The other person’s job",
        "The other person’s family",
        "The other person’s home",
      ],
      answer: "The other person’s home",
    },
    {
      context: "Does it have an elevator? — No, it doesn’t.",
      question: "What does the answer mean?",
      options: [
        "There is no elevator",
        "There is one elevator",
        "There are two elevators",
      ],
      answer: "There is no elevator",
    },
    {
      context: "___ your sister live near you? — No, she doesn’t.",
      question: "Which word completes the question?",
      options: ["Do", "Does", "Is"],
      answer: "Does",
    },
    {
      context: "You ask about one person: your husband.",
      question: "Which question is correct?",
      options: [
        "Do your husband have a car?",
        "Is your husband have a car?",
        "Does your husband have a car?",
      ],
      answer: "Does your husband have a car?",
    },
  ],
} satisfies ConceptCheckData;
