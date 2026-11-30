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
        "Having outsourced routine decisions to algorithms, we may lose confidence in our own judgment.",
      question: "What is the order of events?",
      options: [
        "We lost confidence first, so we handed decisions over.",
        "Both happened at exactly the same moment.",
        "We handed decisions over first, and confidence weakened afterwards.",
      ],
      answer:
        "We handed decisions over first, and confidence weakened afterwards.",
    },
    {
      context: "I approach new technology with guarded optimism.",
      question: "What is the speaker’s attitude?",
      options: [
        "Hopeful but cautious.",
        "Completely enthusiastic.",
        "Completely hostile.",
      ],
      answer: "Hopeful but cautious.",
    },
    {
      context: "Being prompted to upgrade constantly is exhausting.",
      question: "What does the -ing clause describe?",
      options: [
        "An ongoing experience that tires the speaker.",
        "A single event in the past.",
        "A decision the speaker made.",
      ],
      answer: "An ongoing experience that tires the speaker.",
    },
    {
      context:
        "The tool recedes into the background instead of demanding attention.",
      question: "What does this say about good technology?",
      options: [
        "It requires frequent updates.",
        "It works without needing to be noticed.",
        "It is difficult to learn.",
      ],
      answer: "It works without needing to be noticed.",
    },
    {
      context: "Far from simplifying the process, the update made it slower.",
      question: "What is the speaker doing?",
      options: [
        "Denying an expected benefit.",
        "Praising the update.",
        "Describing a future plan.",
      ],
      answer: "Denying an expected benefit.",
    },
  ],
} satisfies ConceptCheckData;
