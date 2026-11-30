import type { ConceptCheckData } from "../../../lesson-step-types";

export const conceptCheck = {
  type: "concept-check",
  slug: "check-meaning",
  label: "Check meaning",
  instruction:
    "Check the meaning. Choose the answer that matches the situation.",
  questions: [
    {
      context: "Ten years ago, the neighborhood had only one small market.",
      question: "What does this sentence describe?",
      options: [
        "A past situation that is no longer true",
        "A plan for a future change",
        "A habit that people have today",
      ],
      answer: "A past situation that is no longer true",
    },
    {
      context: "We used to walk several blocks to buy groceries.",
      question: "What does used to walk tell us?",
      options: [
        "They still walk several blocks today.",
        "They walk several blocks more often now.",
        "They no longer walk several blocks to buy groceries.",
      ],
      answer: "They no longer walk several blocks to buy groceries.",
    },
    {
      context:
        "These days, local farmers ___ produce at a weekly street market.",
      question: "Which words complete the sentence?",
      options: ["sell", "are selling", "will sell"],
      answer: "are selling",
    },
    {
      context:
        "You think there is a chance, but you are not sure, that delivery robots will become common.",
      question: "Which sentence matches this idea?",
      options: [
        "Delivery robots might become common.",
        "Delivery robots will become common.",
        "Delivery robots used to become common.",
      ],
      answer: "Delivery robots might become common.",
    },
  ],
} satisfies ConceptCheckData;
