import type { ConceptCheckData } from "../../../lesson-step-types";

export const conceptCheck = {
  type: "concept-check",
  slug: "check-meaning",
  label: "Check meaning",
  instruction:
    "Check the meaning. Choose the answer that matches the situation.",
  questions: [
    {
      context: "I used to walk to school every day.",
      question: "What does this tell us?",
      options: [
        "The speaker walks to school now",
        "The speaker plans to walk again",
        "The speaker stopped walking to school",
      ],
      answer: "The speaker stopped walking to school",
    },
    {
      context:
        "A: Did you use to play outside after school? B: Yes, I did. My friends and I used to spend every afternoon at the park.",
      question: "When did B spend time at the park?",
      options: [
        "In the past, as a habit",
        "Only last weekend",
        "At the moment",
      ],
      answer: "In the past, as a habit",
    },
    {
      context: "I ___ a phone when I was younger. (negative)",
      question: "Which words complete the sentence?",
      options: ["didn’t used to own", "didn’t use to own", "don’t use to own"],
      answer: "didn’t use to own",
    },
    {
      context: "You are talking about your routine today, not your childhood.",
      question: "Which sentence is appropriate?",
      options: [
        "I usually walk to work now.",
        "I used to walk to work now.",
        "I use to walk to work now.",
      ],
      answer: "I usually walk to work now.",
    },
  ],
} satisfies ConceptCheckData;
