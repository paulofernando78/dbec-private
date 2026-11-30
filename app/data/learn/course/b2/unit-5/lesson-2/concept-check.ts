import type { ConceptCheckData } from "../../../lesson-step-types";

export const conceptCheck = {
  type: "concept-check",
  slug: "check-meaning",
  label: "Check meaning",
  instruction: "Choose the answer. Use meaning, stance, and context—not only the grammar form.",
  questions: [
    {
      context: "He said that the company was planning to reorganize two departments.",
      question: "What does was planning tell us?",
      options: [
        "The original words were probably “is planning”, reported later.",
        "The reorganization has already been completed.",
        "Mateo refused to discuss the plan.",
      ],
      answer: "The original words were probably “is planning”, reported later.",
    },
    {
      context: "No. He claimed that no final decisions had been made.",
      question: "What does claimed suggest about the information?",
      options: [
        "Ian is reporting Mateo’s words without confirming them.",
        "Ian knows for certain that the information is false.",
        "Mateo was unable to speak in the meeting.",
      ],
      answer: "Ian is reporting Mateo’s words without confirming them.",
    },
    {
      context: "I asked him if it was true, and he told me not to believe everything I heard.",
      question: "Why is if used in the reported question?",
      options: [
        "The original question was a yes/no question.",
        "The original question began with a question word.",
        "The original sentence was a command.",
      ],
      answer: "The original question was a yes/no question.",
    },
    {
      context: "He advised us to focus on our current projects and promised to share more information next week.",
      question: "Which pattern follows advised?",
      options: [
        "An object and an infinitive",
        "A gerund",
        "A past participle",
      ],
      answer: "An object and an infinitive",
    },
    {
      context: "She said that the sun rises in the east.",
      question: "Why is rises not backshifted?",
      options: [
        "It states a general truth that is still valid.",
        "The reporting verb is in the present.",
        "Rises is already a past form.",
      ],
      answer: "It states a general truth that is still valid.",
    },
  ],
} satisfies ConceptCheckData;
