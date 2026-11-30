import type { ConceptCheckData } from "../../../lesson-step-types";

export const conceptCheck = {
  type: "concept-check",
  slug: "check-meaning",
  label: "Check meaning",
  instruction:
    "Choose the answer that matches the meaning in context. Use the whole sentence, not only the highlighted words.",
  questions: [
    {
      context: "Wherever field researchers work, they adapt their methods.",
      question: "What does wherever add?",
      options: [
        "It refers to one specific research station.",
        "It means in any place, without restriction.",
        "It means only in coastal areas.",
      ],
      answer: "It means in any place, without restriction.",
    },
    {
      context: "Whenever communities participate, projects last longer.",
      question: "What does whenever mean here?",
      options: [
        "Every time communities take part.",
        "Only the first time communities take part.",
        "At one particular moment in the past.",
      ],
      answer: "Every time communities take part.",
    },
    {
      context: "The reserve where she trained has closed.",
      question: "What does where refer to?",
      options: [
        "The reason for the training.",
        "The place of the training.",
        "The time of the training.",
      ],
      answer: "The place of the training.",
    },
    {
      context: "When funding becomes uncertain, versatile staff are valued.",
      question: "What does the sentence suggest?",
      options: [
        "Staff who can do several jobs cope better with unstable budgets.",
        "Only specialists keep their jobs when budgets fall.",
        "Funding never affects nature-based careers.",
      ],
      answer: "Staff who can do several jobs cope better with unstable budgets.",
    },
    {
      context: "They went off the beaten track for three weeks.",
      question: "Where did they go?",
      options: [
        "Back to the office.",
        "To a crowded tourist route.",
        "To an unfamiliar area away from the usual routes.",
      ],
      answer: "To an unfamiliar area away from the usual routes.",
    },
  ],
} satisfies ConceptCheckData;
