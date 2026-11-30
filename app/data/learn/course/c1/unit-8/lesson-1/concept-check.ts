import type { ConceptCheckData } from "../../../lesson-step-types";

export const conceptCheck = {
  type: "concept-check",
  slug: "check-meaning",
  label: "Check meaning",
  instruction:
    "Choose the answer that matches the meaning in context. Use the whole sentence, not only the highlighted words.",
  questions: [
    {
      context: "The retailer offered me a refund.",
      question: "Which sentence means the same thing?",
      options: [
        "The retailer offered a refund to me.",
        "The retailer offered to me a refund.",
        "The retailer offered me to a refund.",
      ],
      answer: "The retailer offered a refund to me.",
    },
    {
      context: "The assistant explained the refund policy to me.",
      question: "Which word order is correct?",
      options: [
        "The assistant explained me the refund policy.",
        "The assistant explained the refund policy to me.",
        "The assistant explained to the refund policy me.",
      ],
      answer: "The assistant explained the refund policy to me.",
    },
    {
      context:
        "She bought a coat she had wanted for months, at half price.",
      question: "Why is this a genuine bargain?",
      options: [
        "It was cheap, so she bought it on impulse.",
        "It was a real reduction on something she already intended to buy.",
        "It cost more than she had expected.",
      ],
      answer: "It was a real reduction on something she already intended to buy.",
    },
    {
      context: "He felt buyer’s remorse the morning after the sale.",
      question: "What did he feel?",
      options: [
        "Regret about a purchase he had made.",
        "Anger at the shop assistant.",
        "Satisfaction with a good deal.",
      ],
      answer: "Regret about a purchase he had made.",
    },
    {
      context: "We shop around before we splash out.",
      question: "What do the speakers do?",
      options: [
        "They buy the first thing they see.",
        "They avoid expensive shops completely.",
        "They compare options before spending a lot.",
      ],
      answer: "They compare options before spending a lot.",
    },
  ],
} satisfies ConceptCheckData;
