import type { ConceptCheckData } from "../../../lesson-step-types";

export const conceptCheck = {
  type: "concept-check",
  slug: "check-meaning",
  label: "Check meaning",
  instruction: "Choose the answer. Use meaning, stance, and context—not only the grammar form.",
  questions: [
    {
      context: "I’ve become more outgoing since I started my new job.",
      question: "What does this sentence tell us about Leo?",
      options: [
        "His personality has changed over time.",
        "He has always been outgoing.",
        "He wants to change jobs again.",
      ],
      answer: "His personality has changed over time.",
    },
    {
      context: "I don’t mind expressing my opinions, but I can’t stand being the center of attention.",
      question: "Which activity does Nina accept?",
      options: [
        "Expressing her opinions",
        "Being the center of attention",
        "Avoiding conversations",
      ],
      answer: "Expressing her opinions",
    },
    {
      context: "I’d like to be more spontaneous.",
      question: "Has Nina already become more spontaneous?",
      options: [
        "No, it is something she wants to change.",
        "Yes, she has changed already.",
        "No, she dislikes spontaneity.",
      ],
      answer: "No, it is something she wants to change.",
    },
    {
      context: "I avoid expressing my feelings in public.",
      question: "Which form follows avoid?",
      options: ["A gerund", "An infinitive", "A past participle"],
      answer: "A gerund",
    },
    {
      context: "I insist on making my own decisions.",
      question: "Why is making used after on?",
      options: [
        "Because on is a preposition followed by a gerund.",
        "Because on is followed by an infinitive.",
        "Because making is a past participle.",
      ],
      answer: "Because on is a preposition followed by a gerund.",
    },
  ],
} satisfies ConceptCheckData;
