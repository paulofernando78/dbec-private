import type { ConceptCheckData } from "../../../lesson-step-types";

export const conceptCheck = {
  type: "concept-check",
  slug: "check-meaning",
  label: "Check meaning",
  instruction:
    "Check the meaning. Choose the answer that matches the situation.",
  questions: [
    {
      context: "A: What time do you get up? B: At six thirty.",
      question: "When does Sara get up?",
      options: ["At 6:30", "At 7:00", "At 7:45"],
      answer: "At 6:30",
    },
    {
      context: "A: When do you visit your parents? B: On Sundays.",
      question: "When does she visit her parents?",
      options: ["On Saturdays", "On Sundays", "On weekdays"],
      answer: "On Sundays",
    },
    {
      context: "___ he take the bus? — No, he doesn’t.",
      question: "Which word completes the question?",
      options: ["Do", "Is", "Does"],
      answer: "Does",
    },
    {
      context: "You want to know the day of Ana’s parents’ visit.",
      question: "Which question do you ask?",
      options: [
        "What time do you visit your parents?",
        "When do you visit your parents?",
        "Do you visit your parents?",
      ],
      answer: "When do you visit your parents?",
    },
  ],
} satisfies ConceptCheckData;
