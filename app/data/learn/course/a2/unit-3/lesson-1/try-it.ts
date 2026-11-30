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
            {
              text: "How much is ",
            },
            {
              blank: ["this T-shirt", "This T-shirt"],
            },
            {
              text: "?",
            },
          ],
        },
        {
          block: [
            {
              text: "How much are ",
            },
            {
              blank: ["those shoes", "Those shoes"],
            },
            {
              text: "?",
            },
          ],
        },
      ],
    },
    {
      exercise: "transform",
      items: [
        {
          sentence: "This backpack is forty-five dollars.",
          cue: "Rewrite with that one.",
          answer: "That one is forty-five dollars.",
          explanation: "Use that one for a singular item farther from you.",
        },
      ],
    },
    {
      exercise: "unscramble",
      items: [
        {
          words: ["sale?", "on", "are", "ones", "Which"],
          answer: ["Which", "ones", "are", "on", "sale?"],
        },
        {
          words: ["dollars.", "sixty", "are", "sneakers", "These"],
          answer: ["These", "sneakers", "are", "sixty", "dollars."],
        },
      ],
    },
  ],
} satisfies TryItData;
