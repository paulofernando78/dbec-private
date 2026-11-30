import type { TryItData } from "../../../lesson-step-types";

export const tryIt = {
  type: "try-it",
  slug: "try-it",
  label: "Try it",
  instruction:
    "Complete the gaps, rewrite the cue sentence, then build two sentences.",
  tasks: [
    {
      exercise: "gap-fill",
      showWordBank: true,
      blocks: [
        {
          block: [
            { text: "May I have a bottle of " },
            { blank: ["pain medicine", "Pain medicine"] },
            { text: "?" },
          ],
        },
        {
          block: [
            { text: "You could " },
            { blank: ["try these tablets", "Try these tablets"] },
            { text: "." },
          ],
        },
      ],
    },
    {
      exercise: "transform",
      items: [
        {
          sentence: "Why don’t you try these pills?",
          cue: "Rewrite as a suggestion with could.",
          answer: "You could try these pills.",
          explanation: "Use could + base verb for one possible suggestion.",
        },
      ],
    },
    {
      exercise: "unscramble",
      items: [
        {
          words: ["drops?", "cough", "of", "bag", "a", "have", "I", "Can"],
          answer: ["Can", "I", "have", "a", "bag", "of", "cough", "drops?"],
        },
        {
          words: ["pad.", "heating", "a", "get", "should", "You"],
          answer: ["You", "should", "get", "a", "heating", "pad."],
        },
      ],
    },
  ],
} satisfies TryItData;
