import type { ConceptCheckData } from "../../../lesson-step-types";

export const conceptCheck = {
  type: "concept-check",
  slug: "check-meaning",
  label: "Check meaning",
  instruction:
    "Check the meaning. Choose the answer that matches the situation.",
  questions: [
    {
      context: "You don’t have to exchange all your money before the trip.",
      question: "What does this sentence mean?",
      options: [
        "It is not necessary to exchange all the money.",
        "It is forbidden to exchange money.",
        "You must exchange all the money.",
      ],
      answer: "It is not necessary to exchange all the money.",
    },
    {
      context: "You must check the visa requirements.",
      question: "How important is this action?",
      options: [
        "It is a good idea but optional.",
        "It is essential.",
        "It is not allowed.",
      ],
      answer: "It is essential.",
    },
    {
      context:
        "You ___ keep your valuables in your back pocket, because it is not safe.",
      question: "Which word completes the advice?",
      options: ["shouldn’t", "must", "don’t have to"],
      answer: "shouldn’t",
    },
    {
      context:
        "You want to give a friend a strong practical warning about an offline map.",
      question: "Which sentence is the strongest advice?",
      options: [
        "You don’t have to download an offline map.",
        "You could download an offline map.",
        "You’d better download an offline map.",
      ],
      answer: "You’d better download an offline map.",
    },
  ],
} satisfies ConceptCheckData;
