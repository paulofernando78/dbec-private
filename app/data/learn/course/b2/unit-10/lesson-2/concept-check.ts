import type { ConceptCheckData } from "../../../lesson-step-types";

export const conceptCheck = {
  type: "concept-check",
  slug: "check-meaning",
  label: "Check meaning",
  instruction: "Choose the answer. Use meaning, stance, and context—not only the grammar form.",
  questions: [
    {
      context: "I’d like to know why my bill increased this month.",
      question: "How does this differ from the direct question Why did my bill increase?",
      options: [
        "It uses statement word order.",
        "It uses inverted word order.",
        "It removes the question word.",
      ],
      answer: "It uses statement word order.",
    },
    {
      context: "My main concern is whether I’ll continue to be charged for something I didn’t request.",
      question: "Why is whether used here?",
      options: [
        "The original question was a yes/no question.",
        "The speaker expects one exact amount.",
        "The clause reports a past command.",
      ],
      answer: "The original question was a yes/no question.",
    },
    {
      context: "I wonder how anyone could activate it without permission.",
      question: "What does the speaker express?",
      options: [
        "Disbelief about how the charge happened",
        "A request to activate the service",
        "Certainty about who authorized the charge",
      ],
      answer: "Disbelief about how the charge happened",
    },
    {
      context: "The unexplained charge left me baffled and frustrated.",
      question: "What do baffled and frustrated describe?",
      options: [
        "How the customer felt",
        "How the billing system works",
        "How the charge was calculated",
      ],
      answer: "How the customer felt",
    },
    {
      context:
        "I understand why you’re frustrated. I’ll refund the charge and prevent it from happening again.",
      question: "Which two things does this response do?",
      options: [
        "Acknowledges the feeling and offers a remedy",
        "Explains the fee and refuses a refund",
        "Apologizes and ends the call",
      ],
      answer: "Acknowledges the feeling and offers a remedy",
    },
  ],
} satisfies ConceptCheckData;
