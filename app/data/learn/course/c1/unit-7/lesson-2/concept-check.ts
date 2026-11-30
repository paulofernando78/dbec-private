import type { ConceptCheckData } from "../../../lesson-step-types";

export const conceptCheck = {
  type: "concept-check",
  slug: "check-meaning",
  label: "Check meaning",
  instruction:
    "Choose the answer that matches the meaning in context. Use the whole sentence, not only the highlighted words.",
  questions: [
    {
      context: "She spoke as though the outcome were already decided.",
      question: "What does were signal?",
      options: [
        "A polite request for information.",
        "A past event that really happened.",
        "A hypothetical comparison, not a fact.",
      ],
      answer: "A hypothetical comparison, not a fact.",
    },
    {
      context: "They behaved as if the plan belonged to them.",
      question: "Did the plan belong to them?",
      options: [
        "Yes, they had bought it themselves.",
        "The sentence does not comment on ownership.",
        "Not literally; the sentence describes how it felt.",
      ],
      answer: "Not literally; the sentence describes how it felt.",
    },
    {
      context: "The project changed the way people saw their street.",
      question: "Which version is correct?",
      options: [
        "… the way people saw their street.",
        "… the way that how people saw their street.",
        "… the way how people saw their street.",
      ],
      answer: "… the way people saw their street.",
    },
    {
      context: "The scheme was designed with residents from the outset.",
      question: "When were residents involved?",
      options: [
        "From the very beginning.",
        "Only at the final stage.",
        "After the scheme was completed.",
      ],
      answer: "From the very beginning.",
    },
    {
      context: "The announcement marked a turning point for the neighbourhood.",
      question: "What does turning point mean?",
      options: [
        "A place where traffic is allowed to turn.",
        "The moment when a situation begins to change decisively.",
        "The end of a long and unsuccessful process.",
      ],
      answer: "The moment when a situation begins to change decisively.",
    },
  ],
} satisfies ConceptCheckData;
