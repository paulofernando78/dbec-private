import type { ConceptCheckData } from "../../../lesson-step-types";

export const conceptCheck = {
  type: "concept-check",
  slug: "check-meaning",
  label: "Check meaning",
  instruction: "Choose the answer. Use meaning, stance, and context—not only the grammar form.",
  questions: [
    {
      context: "We’ve analyzed the situation, and the cafeteria throws away hundreds of meals each week.",
      question: "What does analyze the situation mean here?",
      options: [
        "Examine the facts before deciding what to do",
        "Complain about the cafeteria staff",
        "Count how many students use the cafeteria",
      ],
      answer: "Examine the facts before deciding what to do",
    },
    {
      context:
        "Could we organize a system that offers surplus food to students at the end of the day?",
      question: "What is the purpose of the suggested system?",
      options: [
        "Giving leftover meals to students",
        "Selling more meals during the day",
        "Reducing the number of students served",
      ],
      answer: "Giving leftover meals to students",
    },
    {
      context: "That would reduce waste, which would also lower disposal costs.",
      question: "What does which refer to?",
      options: [
        "The whole idea of reducing waste",
        "Only the word waste",
        "The cafeteria building",
      ],
      answer: "The whole idea of reducing waste",
    },
    {
      context: "The pilot reduced food waste by thirty percent, which was better than expected.",
      question: "What does the which clause add?",
      options: [
        "The speaker’s evaluation of the result",
        "A second, unrelated result",
        "A condition for the pilot to continue",
      ],
      answer: "The speaker’s evaluation of the result",
    },
    {
      context: "We should explore alternatives before making a decision.",
      question: "Which collocation does the sentence use?",
      options: ["explore alternatives", "explore a decision", "explore a problem"],
      answer: "explore alternatives",
    },
  ],
} satisfies ConceptCheckData;
