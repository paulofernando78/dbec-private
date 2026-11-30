import type { ConceptCheckData } from "../../../lesson-step-types";

export const conceptCheck = {
  type: "concept-check",
  slug: "check-meaning",
  label: "Check meaning",
  instruction:
    "Check the meaning. Choose the answer that matches the situation.",
  questions: [
    {
      context: "After everyone sits down, the host serves tea.",
      question: "When does the host serve tea?",
      options: [
        "Before everyone sits down",
        "After everyone sits down",
        "While people are standing",
      ],
      answer: "After everyone sits down",
    },
    {
      context: "Before the meal begins, the family expresses gratitude.",
      question: "Which action happens first?",
      options: [
        "The meal begins.",
        "The family leaves the table.",
        "The family expresses gratitude.",
      ],
      answer: "The family expresses gratitude.",
    },
    {
      context: "Guests usually stay until the host serves dessert.",
      question: "What does until tell us?",
      options: [
        "Why the host serves dessert",
        "When the staying ends",
        "Where the guests sit",
      ],
      answer: "When the staying ends",
    },
    {
      context:
        "Guests enter the house, and they take off their shoes at the same general time.",
      question: "Which sentence joins the two actions correctly?",
      options: [
        "When guests will enter the house, they take off their shoes.",
        "When guests entered the house, they take off their shoes.",
        "When guests enter the house, they take off their shoes.",
      ],
      answer: "When guests enter the house, they take off their shoes.",
    },
  ],
} satisfies ConceptCheckData;
