import type { ConceptCheckData } from "../../../lesson-step-types";

export const conceptCheck = {
  type: "concept-check",
  slug: "check-meaning",
  label: "Check meaning",
  instruction:
    "Check the meaning. Choose the answer that matches the situation.",
  questions: [
    {
      context: "This house isn’t spacious enough for six people.",
      question: "What does the speaker mean?",
      options: [
        "The house is too small for six people",
        "The house is too big for six people",
        "The house is exactly right for six people",
      ],
      answer: "The house is too small for six people",
    },
    {
      context:
        "The neighborhood isn’t as lively as downtown, but the balcony is just as sunny as the one in our old apartment.",
      question: "What does the speaker say about the balcony?",
      options: [
        "It is sunnier than before",
        "It is less sunny than before",
        "It is equally sunny",
      ],
      answer: "It is equally sunny",
    },
    {
      context: "The tenants make ___ noise in the hallway.",
      question: "Which words complete the sentence?",
      options: ["too many", "too much", "enough"],
      answer: "too much",
    },
    {
      context:
        "You are comparing the amount of natural light in two apartments.",
      question: "Which sentence is correct?",
      options: [
        "This apartment doesn’t get as much light as the old one.",
        "This apartment doesn’t get as many light as the old one.",
        "This apartment doesn’t get so much light than the old one.",
      ],
      answer: "This apartment doesn’t get as much light as the old one.",
    },
  ],
} satisfies ConceptCheckData;
