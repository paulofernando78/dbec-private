import type { ConceptCheckData } from "../../../lesson-step-types";

export const conceptCheck = {
  type: "concept-check",
  slug: "check-meaning",
  label: "Check meaning",
  instruction:
    "Check the meaning. Choose the answer that matches the situation.",
  questions: [
    {
      context: "I’ve been training for a charity race for the last two months.",
      question: "What does this sentence tell us?",
      options: [
        "The training finished two months ago.",
        "The training started two months ago and continues.",
        "The speaker will start training next month.",
      ],
      answer: "The training started two months ago and continues.",
    },
    {
      context:
        "How long have you been learning photography? — I’ve been taking evening classes since March.",
      question: "What does since March tell us?",
      options: [
        "How many classes there are",
        "When the classes will end",
        "When the classes started",
      ],
      answer: "When the classes started",
    },
    {
      context: "She ___ been training for the race since April.",
      question: "Which word completes the sentence?",
      options: ["have", "has", "is"],
      answer: "has",
    },
    {
      context:
        "You want to talk about an activity that started in the past and is still continuing.",
      question: "Which sentence is appropriate?",
      options: [
        "I’m taking evening classes next March.",
        "I took evening classes in March.",
        "I’ve been taking evening classes since March.",
      ],
      answer: "I’ve been taking evening classes since March.",
    },
  ],
} satisfies ConceptCheckData;
