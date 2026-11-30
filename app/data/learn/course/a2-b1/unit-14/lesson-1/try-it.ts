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
              text: "It ",
            },
            {
              blank: ["might mean", "Might mean"],
            },
            {
              text: " that she wants us to wait.",
            },
          ],
        },
        {
          block: [
            {
              text: "That ",
            },
            {
              blank: ["must mean", "Must mean"],
            },
            {
              text: " everything is fine.",
            },
          ],
        },
      ],
    },
    {
      exercise: "transform",
      items: [
        {
          sentence: "It definitely means that she is busy.",
          cue: "Rewrite with probably instead of definitely.",
          answer: "It probably means that she is busy.",
          explanation: "Probably shows a likely but uncertain interpretation.",
        },
      ],
    },
    {
      exercise: "unscramble",
      items: [
        {
          words: [
            "wait.",
            "to",
            "us",
            "wants",
            "she",
            "that",
            "mean",
            "might",
            "It",
          ],
          answer: [
            "It",
            "might",
            "mean",
            "that",
            "she",
            "wants",
            "us",
            "to",
            "wait.",
          ],
        },
        {
          words: ["unsure.", "is", "person", "the", "mean", "could", "It"],
          answer: ["It", "could", "mean", "the", "person", "is", "unsure."],
        },
      ],
    },
  ],
} satisfies TryItData;
