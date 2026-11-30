import type { ConceptCheckData } from "../../../lesson-step-types";

export const conceptCheck = {
  type: "concept-check",
  slug: "check-meaning",
  label: "Check meaning",
  instruction:
    "Check the meaning. Choose the answer that matches the situation.",
  questions: [
    {
      context:
        "A: Did you enjoy your vacation? B: Yes, I did. I went to Recife.",
      question: "What does B say about the vacation?",
      options: ["B didn’t enjoy it.", "B enjoyed it.", "B stayed home."],
      answer: "B enjoyed it.",
    },
    {
      context: "Yesterday we ___ local food at a small restaurant.",
      question: "Which word completes the sentence?",
      options: ["ate", "eat", "eated"],
      answer: "ate",
    },
    {
      context:
        "A: Did you stay at a hotel? B: No, we didn’t. We stayed with my aunt.",
      question: "Where did B sleep?",
      options: ["At a hotel.", "With an aunt.", "In a restaurant."],
      answer: "With an aunt.",
    },
    {
      context: "Last year, I visited Recife.",
      question: "Which question asks about that past trip?",
      options: [
        "Do you visit Recife?",
        "Are you visiting Recife?",
        "Did you visit Recife?",
      ],
      answer: "Did you visit Recife?",
    },
  ],
} satisfies ConceptCheckData;
