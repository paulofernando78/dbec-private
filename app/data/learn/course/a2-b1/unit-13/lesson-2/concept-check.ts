import type { ConceptCheckData } from "../../../lesson-step-types";

export const conceptCheck = {
  type: "concept-check",
  slug: "check-meaning",
  label: "Check meaning",
  instruction:
    "Check the meaning. Choose the answer that matches the situation.",
  questions: [
    {
      context: "She’s a filmmaker who writes her own scripts.",
      question: "Who writes the scripts?",
      options: ["The filmmaker", "A separate scriptwriter", "The actors"],
      answer: "The filmmaker",
    },
    {
      context:
        "A: Is that the documentary which follows young musicians? B: Exactly. It was filmed in five different cities.",
      question: "What is the documentary about?",
      options: [
        "Five different cities",
        "The audience award",
        "A group of young musicians on tour",
      ],
      answer: "A group of young musicians on tour",
    },
    {
      context: "It’s a thriller ___ won the audience award last night.",
      question: "Which word completes the sentence?",
      options: ["who", "which", "whose"],
      answer: "which",
    },
    {
      context: "You are describing a director and the film she made.",
      question: "Which sentence is correct?",
      options: [
        "She’s the director who made the film.",
        "She’s the director which made the film.",
        "She’s the director who she made the film.",
      ],
      answer: "She’s the director who made the film.",
    },
  ],
} satisfies ConceptCheckData;
