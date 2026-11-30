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
              text: "Were you in California? — Yes, I ",
            },
            {
              blank: ["was", "Was"],
            },
            {
              text: ".",
            },
          ],
        },
        {
          block: [
            {
              text: "The beaches ",
            },
            {
              blank: ["were", "Were"],
            },
            {
              text: " beautiful.",
            },
          ],
        },
      ],
    },
    {
      exercise: "transform",
      items: [
        {
          sentence: "The hotel was comfortable.",
          cue: "Rewrite as a negative past statement with be.",
          answer: "The hotel wasn’t comfortable.",
          explanation: "Use wasn’t after a singular subject in the past.",
        },
      ],
    },
    {
      exercise: "unscramble",
      items: [
        {
          words: ["vacation?", "on", "you", "were", "Where"],
          answer: ["Where", "were", "you", "on", "vacation?"],
        },
        {
          words: ["sunny.", "and", "warm", "was", "It"],
          answer: ["It", "was", "warm", "and", "sunny."],
        },
      ],
    },
  ],
} satisfies TryItData;
