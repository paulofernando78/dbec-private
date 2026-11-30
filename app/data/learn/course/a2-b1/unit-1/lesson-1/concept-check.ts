import type { ConceptCheckData } from "../../../lesson-step-types";

export const conceptCheck = {
  type: "concept-check",
  slug: "check-meaning",
  label: "Check meaning",
  instruction:
    "Check the meaning. Choose the answer that matches the situation.",
  questions: [
    {
      context: "A: Where were you born? B: I was born in Córdoba.",
      question: "What is B giving?",
      options: ["A present address", "A place of birth", "A future plan"],
      answer: "A place of birth",
    },
    {
      context:
        "A: Did you take English classes in Argentina? B: Yes, I did. I took classes for a year.",
      question: "What does B describe?",
      options: [
        "A class happening now",
        "A plan for next year",
        "A finished past experience",
      ],
      answer: "A finished past experience",
    },
    {
      context: "___ you born in Buenos Aires? — No, I wasn’t.",
      question: "Which word completes the question?",
      options: ["Were", "Did", "Was"],
      answer: "Were",
    },
    {
      context: "You want to know the year your friend moved to Los Angeles.",
      question: "Which question is correct?",
      options: [
        "When did you moved to Los Angeles?",
        "When did you move to Los Angeles?",
        "When you moved to Los Angeles?",
      ],
      answer: "When did you move to Los Angeles?",
    },
  ],
} satisfies ConceptCheckData;
