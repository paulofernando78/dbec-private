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
      blocks: [
        {
          block: [
            { blank: ["Be sure to enable", "be sure to enable"] },
            { text: " two-factor authentication. " },
            { blank: ["Make sure to save", "make sure to save"] },
            { text: " backup copies of your files." },
          ],
        },
        {
          block: [
            { blank: ["Remember to lock", "remember to lock"] },
            { text: " your screen when you leave. " },
            { blank: ["Don’t forget to check", "don’t forget to check"] },
            { text: " your privacy settings." },
          ],
        },
      ],
    },
    {
      exercise: "transform",
      items: [
        {
          sentence: "You should lock your screen when you leave.",
          cue: "Rewrite with Remember to.",
          answer: "Remember to lock your screen when you leave.",
          explanation: "Remember to plus the base verb gives a reminder.",
        },
      ],
    },
    {
      exercise: "unscramble",
      items: [
        {
          words: ["publicly.", "location", "your", "share", "to", "not", "Try"],
          answer: [
            "Try",
            "not",
            "to",
            "share",
            "your",
            "location",
            "publicly.",
          ],
        },
        {
          words: ["first.", "password", "your", "check", "to", "sure", "Be"],
          answer: ["Be", "sure", "to", "check", "your", "password", "first."],
        },
      ],
    },
  ],
} satisfies TryItData;
