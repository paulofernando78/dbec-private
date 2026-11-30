import type { ConceptCheckData } from "../../../lesson-step-types";

export const conceptCheck = {
  type: "concept-check",
  slug: "check-meaning",
  label: "Check meaning",
  instruction: "Choose the answer. Use meaning, stance, and context—not only the grammar form.",
  questions: [
    {
      context: "It’s an exciting large modern city with excellent public transportation.",
      question: "Why does exciting come before large?",
      options: [
        "An opinion adjective normally comes before size.",
        "Shorter adjectives always come first.",
        "The sentence breaks the usual order.",
      ],
      answer: "An opinion adjective normally comes before size.",
    },
    {
      context: "Greenfield is cheaper, but it’s a quiet little suburban town. Wouldn’t you get bored?",
      question: "What is Owen suggesting?",
      options: [
        "That Greenfield might be too dull for them.",
        "That Greenfield is too expensive for them.",
        "That Greenfield has too many shops.",
      ],
      answer: "That Greenfield might be too dull for them.",
    },
    {
      context: "Despite its smaller size, Greenfield offers a better quality of life.",
      question: "What follows despite?",
      options: ["A noun phrase", "A complete finite clause", "A question form"],
      answer: "A noun phrase",
    },
    {
      context: "The nightlife is appealing. However, housing is expensive and the streets get crowded.",
      question: "What does however do?",
      options: [
        "It introduces a contrasting point.",
        "It adds a similar point.",
        "It gives a reason for the previous sentence.",
      ],
      answer: "It introduces a contrasting point.",
    },
    {
      context: "Harbor Point is a busy port town, while Greenfield is a quiet suburban town.",
      question: "What does port town tell us about Harbor Point?",
      options: ["Its main function and location", "Its population size", "Its climate"],
      answer: "Its main function and location",
    },
  ],
} satisfies ConceptCheckData;
