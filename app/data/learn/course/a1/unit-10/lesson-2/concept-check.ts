import type { ConceptCheckData } from "../../../lesson-step-types";

export const conceptCheck = {
  type: "concept-check",
  slug: "check-meaning",
  label: "Check meaning",
  instruction:
    "Check the meaning. Choose the answer that matches the situation.",
  questions: [
    {
      context: "She can dance very well.",
      question: "What does this mean?",
      options: [
        "She wants to learn to dance",
        "She is able to dance well",
        "She cannot dance",
      ],
      answer: "She is able to dance well",
    },
    {
      context: "Can you swim? — No, I can’t.",
      question: "What does the answer mean?",
      options: [
        "The person is not able to swim",
        "The person swims every day",
        "The person wants to swim",
      ],
      answer: "The person is not able to swim",
    },
    {
      context: "She can ___ very well.",
      question: "Which words complete the sentence?",
      options: ["dances", "to dance", "dance"],
      answer: "dance",
    },
    {
      context: "Someone asks: “Can you sing?”",
      question: "Which short answer is correct?",
      options: ["Yes, I do.", "Yes, I can.", "Yes, I am."],
      answer: "Yes, I can.",
    },
  ],
} satisfies ConceptCheckData;
