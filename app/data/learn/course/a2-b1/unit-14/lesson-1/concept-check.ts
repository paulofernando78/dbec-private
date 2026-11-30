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
        "The video has no sound. The woman is holding up one open hand, and it might mean she wants the man to wait.",
      question: "How certain is the speaker?",
      options: [
        "Completely certain",
        "Not certain — it is one possibility",
        "Certain that she wants something else",
      ],
      answer: "Not certain — it is one possibility",
    },
    {
      context:
        "Now she’s smiling and giving him two thumbs up. That must mean everything is fine.",
      question: "What does must show here?",
      options: [
        "A rule that everyone follows",
        "Something that happened long ago",
        "That the speaker is almost certain",
      ],
      answer: "That the speaker is almost certain",
    },
    {
      context:
        "The man is raising both shoulders because he doesn’t know which door to use, so it ___ mean he’s unsure.",
      question: "Which word completes the sentence and shows possibility?",
      options: ["might", "must", "definitely"],
      answer: "might",
    },
    {
      context:
        "You are almost certain about a gesture, but not completely sure.",
      question: "Which sentence is the best choice?",
      options: [
        "That definitely means he’s unsure.",
        "That must mean he’s unsure.",
        "That may mean he’s unsure.",
      ],
      answer: "That must mean he’s unsure.",
    },
  ],
} satisfies ConceptCheckData;
