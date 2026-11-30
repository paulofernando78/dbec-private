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
            {
              text: "I’ve ",
            },
            {
              blank: ["been training", "Been training"],
            },
            {
              text: " for a charity race for the last two months.",
            },
          ],
        },
        {
          block: [
            {
              text: "How long ",
            },
            {
              blank: ["have you been learning", "Have you been learning"],
            },
            {
              text: " photography?",
            },
          ],
        },
      ],
    },
    {
      exercise: "transform",
      items: [
        {
          sentence: "I take evening classes since March.",
          cue: "Rewrite with the present perfect continuous.",
          answer: "I’ve been taking evening classes since March.",
          explanation:
            "Use have been + -ing with since for an action that continues from a starting point.",
        },
      ],
    },
    {
      exercise: "unscramble",
      items: [
        {
          words: [
            "months.",
            "two",
            "last",
            "the",
            "for",
            "training",
            "been",
            "I’ve",
          ],
          answer: [
            "I’ve",
            "been",
            "training",
            "for",
            "the",
            "last",
            "two",
            "months.",
          ],
        },
        {
          words: ["enough.", "sleeping", "been", "haven’t", "I"],
          answer: ["I", "haven’t", "been", "sleeping", "enough."],
        },
      ],
    },
  ],
} satisfies TryItData;
