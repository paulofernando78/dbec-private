import type { ConceptCheckData } from "../../../lesson-step-types";

export const conceptCheck = {
  type: "concept-check",
  slug: "check-meaning",
  label: "Check meaning",
  instruction:
    "Choose the answer that matches the meaning in context. Use the whole sentence, not only the highlighted words.",
  questions: [
    {
      context:
        "The potential is immense, but the ethical safeguards remain unevenly developed.",
      question: "What does unevenly developed suggest about the safeguards?",
      options: [
        "None of them exists yet.",
        "All of them are equally strict.",
        "Some are strong and others are weak.",
      ],
      answer: "Some are strong and others are weak.",
    },
    {
      context: "Innovation is not inherently beneficial.",
      question: "What does the speaker mean?",
      options: [
        "Innovation never helps anyone.",
        "All innovation is harmful by nature.",
        "Its value depends on how and by whom it is used.",
      ],
      answer: "Its value depends on how and by whom it is used.",
    },
    {
      context:
        "A breakthrough may create consequences that cannot readily be reversed.",
      question: "What is the warning?",
      options: [
        "Some effects may be very difficult to undo.",
        "The breakthrough will certainly fail.",
        "The consequences are easy to predict.",
      ],
      answer: "Some effects may be very difficult to undo.",
    },
    {
      context: "Caution need not impede progress.",
      question: "What does need not express here?",
      options: [
        "It is not necessary for caution to stop progress.",
        "Caution is forbidden in this field.",
        "Progress has already stopped.",
      ],
      answer: "It is not necessary for caution to stop progress.",
    },
    {
      context:
        "An algorithm trained on biased data will reproduce the biases it was given.",
      question: "Why is the biases definite?",
      options: [
        "This is the first mention of biases.",
        "The relative clause identifies which biases are meant.",
        "Biases is an uncountable noun.",
      ],
      answer: "The relative clause identifies which biases are meant.",
    },
  ],
} satisfies ConceptCheckData;
