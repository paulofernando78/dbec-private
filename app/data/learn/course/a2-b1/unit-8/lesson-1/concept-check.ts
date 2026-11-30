import type { ConceptCheckData } from "../../../lesson-step-types";

export const conceptCheck = {
  type: "concept-check",
  slug: "check-meaning",
  label: "Check meaning",
  instruction:
    "Check the meaning. Choose the answer that matches the situation.",
  questions: [
    {
      context: "June 21 is the day when our town holds its summer festival.",
      question: "What happens on June 21?",
      options: [
        "The town closes for the summer.",
        "The festival moves to another day.",
        "The town holds a summer festival.",
      ],
      answer: "The town holds a summer festival.",
    },
    {
      context:
        "Graduation day is a day ___ students celebrate their achievements.",
      question: "Which word completes the sentence?",
      options: ["which", "when", "what"],
      answer: "when",
    },
    {
      context:
        "The last Friday in October is an evening when neighbors share food and music.",
      question: "What kind of evening is this?",
      options: [
        "A sports day",
        "A graduation day",
        "A neighborhood celebration",
      ],
      answer: "A neighborhood celebration",
    },
    {
      context:
        "You want to add information about a place where local artists perform.",
      question: "Which sentence is correct?",
      options: [
        "The park is the place where local artists perform.",
        "The park is the place when local artists perform.",
        "The park is the place who local artists perform.",
      ],
      answer: "The park is the place where local artists perform.",
    },
  ],
} satisfies ConceptCheckData;
