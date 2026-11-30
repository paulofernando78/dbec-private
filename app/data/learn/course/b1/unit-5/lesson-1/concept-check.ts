import type { ConceptCheckData } from "../../../lesson-step-types";

export const conceptCheck = {
  type: "concept-check",
  slug: "check-meaning",
  label: "Check meaning",
  instruction: "Check the meaning. Choose the answer that matches the sentence.",
  questions: [
    {
      context: "Something I’d be worried about is the local food.",
      question: "Is the speaker worried about the food?",
      options: ["Yes", "No"],
      answer: "Yes",
    },
    {
      context: "The people I’d miss the most are my parents.",
      question: "Does the sentence name the people the speaker would miss?",
      options: ["Yes", "No"],
      answer: "Yes",
    },
    {
      context: "Trying new foods is something I’d be enthusiastic about.",
      question: "What is the speaker enthusiastic about?",
      options: ["New foods", "The speaker’s mood"],
      answer: "New foods",
    },
    {
      context: "Speaking a foreign language might make me feel insecure.",
      question: "Is the feeling positive, negative, or neutral?",
      options: ["Positive", "Negative", "Neutral"],
      answer: "Negative",
    },
  ],
} satisfies ConceptCheckData;
