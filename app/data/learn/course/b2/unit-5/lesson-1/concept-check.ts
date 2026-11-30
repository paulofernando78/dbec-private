import type { ConceptCheckData } from "../../../lesson-step-types";

export const conceptCheck = {
  type: "concept-check",
  slug: "check-meaning",
  label: "Check meaning",
  instruction: "Choose the answer. Use meaning, stance, and context—not only the grammar form.",
  questions: [
    {
      context: "It’s unusual to have this much rain in October.",
      question: "What does Ethan think about the rain?",
      options: [
        "He finds it surprising for the month.",
        "He thinks it rains this much every October.",
        "He expects the rain to stop immediately.",
      ],
      answer: "He finds it surprising for the month.",
    },
    {
      context: "Starting a conversation with a stranger can feel awkward, though.",
      question: "What does Sofia mean?",
      options: [
        "It can be difficult, but it is still worth doing.",
        "She avoids speaking to strangers completely.",
        "She finds it easy to start conversations.",
      ],
      answer: "It can be difficult, but it is still worth doing.",
    },
    {
      context: "It’s considered impolite to interrupt people.",
      question: "What does this sentence describe?",
      options: [
        "Behavior according to a social norm",
        "One person’s private dislike",
        "A rule that applies only at work",
      ],
      answer: "Behavior according to a social norm",
    },
    {
      context: "It’s customary for the complimenter to say something positive.",
      question: "Who usually says something positive?",
      options: [
        "The person giving the compliment",
        "The person receiving the compliment",
        "Anyone who overhears the compliment",
      ],
      answer: "The person giving the compliment",
    },
    {
      context: "Sorry, I’ve got to run, but it was great meeting you.",
      question: "Why does Ethan say this?",
      options: [
        "He needs to leave and wants to close the conversation politely.",
        "He wants to keep the conversation going for longer.",
        "He is annoyed with Sofia and wants to end the argument.",
      ],
      answer: "He needs to leave and wants to close the conversation politely.",
    },
  ],
} satisfies ConceptCheckData;
