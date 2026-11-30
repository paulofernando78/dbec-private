import type { ConceptCheckData } from "../../../lesson-step-types";

export const conceptCheck = {
  type: "concept-check",
  slug: "check-meaning",
  label: "Check meaning",
  instruction:
    "Check the meaning. Choose the answer that matches the situation.",
  questions: [
    {
      context:
        "There are too many cars downtown, so there is too much pollution.",
      question: "Why is there too much pollution?",
      options: [
        "The city has too many cars",
        "The city has too few buses",
        "The city lacks parking space",
      ],
      answer: "The city has too many cars",
    },
    {
      context: "There aren’t enough police officers here at night.",
      question: "What does this mean?",
      options: [
        "There are too many officers",
        "The number of officers is too low",
        "The officers work only at night",
      ],
      answer: "The number of officers is too low",
    },
    {
      context: "There should be ___ pollution in the city centre.",
      question: "Which word completes the sentence?",
      options: ["fewer", "many", "less"],
      answer: "less",
    },
    {
      context: "You are comparing the number of cars on two streets.",
      question: "Which sentence is correct?",
      options: [
        "This street has fewer cars than the main road.",
        "This street has less cars than the main road.",
        "This street has few cars than the main road.",
      ],
      answer: "This street has fewer cars than the main road.",
    },
  ],
} satisfies ConceptCheckData;
