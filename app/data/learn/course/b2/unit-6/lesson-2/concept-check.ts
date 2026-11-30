import type { ConceptCheckData } from "../../../lesson-step-types";

export const conceptCheck = {
  type: "concept-check",
  slug: "check-meaning",
  label: "Check meaning",
  instruction: "Choose the answer. Use meaning, stance, and context—not only the grammar form.",
  questions: [
    {
      context: "I’d been waiting for my suitcase for nearly an hour when everyone else left.",
      question: "Which action happened first?",
      options: [
        "The waiting",
        "Everyone leaving",
        "Both happened at exactly the same moment",
      ],
      answer: "The waiting",
    },
    {
      context: "Up until then, I’d never lost anything important while traveling.",
      question: "What does this tell us?",
      options: [
        "Losing something important was a new experience for her.",
        "She loses important things regularly.",
        "She lost something important after that trip.",
      ],
      answer: "Losing something important was a new experience for her.",
    },
    {
      context: "Meanwhile, an employee had been calling my name at another carousel.",
      question: "What does meanwhile show?",
      options: [
        "Two things were happening at the same time.",
        "One event caused the other.",
        "The employee called after Mina had left the airport.",
      ],
      answer: "Two things were happening at the same time.",
    },
    {
      context: "The thing you have to know is that I’d been standing in the wrong terminal the whole time.",
      question: "Why does Mina use this expression?",
      options: [
        "To go back and give the key context",
        "To end the story quickly",
        "To ask Luis a question",
      ],
      answer: "To go back and give the key context",
    },
    {
      context: "To make a long story short, the airline hadn’t lost it—I had lost myself.",
      question: "What is Mina doing here?",
      options: [
        "Summarizing and resolving the story",
        "Beginning a completely new story",
        "Correcting Luis’s grammar",
      ],
      answer: "Summarizing and resolving the story",
    },
  ],
} satisfies ConceptCheckData;
