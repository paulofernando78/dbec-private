import type { ConceptCheckData } from "../../../lesson-step-types";

export const conceptCheck = {
  type: "concept-check",
  slug: "check-meaning",
  label: "Check meaning",
  instruction:
    "Check the meaning. Choose the answer that matches the situation.",
  questions: [
    {
      context: "If I won a free plane ticket, I would visit New Zealand.",
      question: "Is the speaker going to New Zealand?",
      options: [
        "Yes, the trip is already booked",
        "No, the situation is imaginary",
        "Yes, because the ticket is free",
      ],
      answer: "No, the situation is imaginary",
    },
    {
      context: "If I won the ticket, I might stay for three weeks.",
      question: "What does might tell us?",
      options: [
        "The stay is only possible, not certain",
        "The stay is certain",
        "The stay already happened",
      ],
      answer: "The stay is only possible, not certain",
    },
    {
      context: "If I ___ a free plane ticket, I would visit New Zealand.",
      question: "Which word completes the sentence?",
      options: ["win", "won", "would win"],
      answer: "won",
    },
    {
      context:
        "Your friend says: “If I won a million euros, I buy a new house.”",
      question: "Which sentence corrects the mistake?",
      options: [
        "If I won a million euros, I will buy a new house.",
        "If I would win a million euros, I bought a new house.",
        "If I won a million euros, I would buy a new house.",
      ],
      answer: "If I won a million euros, I would buy a new house.",
    },
  ],
} satisfies ConceptCheckData;
