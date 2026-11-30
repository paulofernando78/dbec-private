import type { ConceptCheckData } from "../../../lesson-step-types";

export const conceptCheck = {
  type: "concept-check",
  slug: "check-meaning",
  label: "Check meaning",
  instruction:
    "Choose the answer that matches the meaning in context. Use the whole sentence, not only the highlighted words.",
  questions: [
    {
      context:
        "What shapes a first impression is the coherence between appearance and speech.",
      question: "What does the sentence emphasise?",
      options: [
        "The cost of the clothes someone is wearing.",
        "The speed at which people speak.",
        "The agreement between what people see and what they hear.",
      ],
      answer: "The agreement between what people see and what they hear.",
    },
    {
      context:
        "What struck me wasn’t her formality, but how at ease she seemed.",
      question: "What impressed the speaker most?",
      options: [
        "Her very formal clothes.",
        "Her loud voice.",
        "Her calm, relaxed manner.",
      ],
      answer: "Her calm, relaxed manner.",
    },
    {
      context:
        "His meticulous presentation projected competence while creating distance.",
      question: "What was the unintended effect?",
      options: [
        "People felt he was hard to approach.",
        "People thought he was incompetent.",
        "People ignored what he said.",
      ],
      answer: "People felt he was hard to approach.",
    },
    {
      context:
        "People respond not merely to what we wear, but to the confidence with which we inhabit it.",
      question: "Which statement matches the speaker’s view?",
      options: [
        "Clothes matter, but how we carry them matters more.",
        "Clothes are the only thing people notice.",
        "Confidence is irrelevant if the clothes are expensive.",
      ],
      answer: "Clothes matter, but how we carry them matters more.",
    },
    {
      context:
        "It isn’t expensive clothes that create authority; it’s the assurance behind them.",
      question: "What is the function of It isn’t … that …?",
      options: [
        "It reports what another person said.",
        "It rejects an expected explanation and replaces it.",
        "It asks a question about clothes.",
      ],
      answer: "It rejects an expected explanation and replaces it.",
    },
  ],
} satisfies ConceptCheckData;
