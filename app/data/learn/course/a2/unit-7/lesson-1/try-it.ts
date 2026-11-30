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
              text: "Did you work on Saturday? — Yes, I ",
            },
            {
              blank: ["did", "Did"],
            },
            {
              text: ".",
            },
          ],
        },
        {
          block: [
            {
              text: "I ",
            },
            {
              blank: ["went shopping", "Went shopping"],
            },
            {
              text: " downtown.",
            },
          ],
        },
      ],
    },
    {
      exercise: "transform",
      items: [
        {
          sentence: "We invite friends.",
          cue: "Rewrite in the simple past.",
          answer: "We invited friends.",
          explanation: "Add -ed to regular verbs in the simple past.",
        },
      ],
    },
    {
      exercise: "unscramble",
      items: [
        {
          words: ["Saturday?", "on", "do", "Neil", "did", "What"],
          answer: ["What", "did", "Neil", "do", "on", "Saturday?"],
        },
        {
          words: [
            "ride.",
            "bike",
            "a",
            "took",
            "and",
            "game",
            "a",
            "bought",
            "I",
          ],
          answer: [
            "I",
            "bought",
            "a",
            "game",
            "and",
            "took",
            "a",
            "bike",
            "ride.",
          ],
        },
      ],
    },
  ],
} satisfies TryItData;
