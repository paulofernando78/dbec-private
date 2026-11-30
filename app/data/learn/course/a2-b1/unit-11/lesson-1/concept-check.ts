import type { ConceptCheckData } from "../../../lesson-step-types";

export const conceptCheck = {
  type: "concept-check",
  slug: "check-meaning",
  label: "Check meaning",
  instruction:
    "Check the meaning. Choose the answer that matches the situation.",
  questions: [
    {
      context: "The Mona Lisa was painted by Leonardo da Vinci.",
      question: "What is the focus of this sentence?",
      options: [
        "Leonardo da Vinci and his other paintings",
        "The painting and who created it",
        "When the painting was sold",
      ],
      answer: "The painting and who created it",
    },
    {
      context:
        "The Eiffel Tower was built by Gustave Eiffel’s company for the 1889 World’s Fair.",
      question: "Who built the Eiffel Tower?",
      options: ["Gustave Eiffel’s company", "The city of Paris", "I. M. Pei"],
      answer: "Gustave Eiffel’s company",
    },
    {
      context: "The Louvre Pyramid ___ by I. M. Pei in 1989.",
      question: "Which words complete the sentence?",
      options: ["designed", "were designed", "was designed"],
      answer: "was designed",
    },
    {
      context: "You want to focus on the work, not on the person who made it.",
      question: "Which sentence is appropriate?",
      options: [
        "Leonardo da Vinci painted the Mona Lisa.",
        "The Mona Lisa was painted by Leonardo da Vinci.",
        "The Mona Lisa is painted by Leonardo da Vinci.",
      ],
      answer: "The Mona Lisa was painted by Leonardo da Vinci.",
    },
  ],
} satisfies ConceptCheckData;
