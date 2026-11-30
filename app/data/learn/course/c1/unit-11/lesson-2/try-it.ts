import type { TryItData } from "../../../lesson-step-types";

export const tryIt = {
  type: "try-it",
  slug: "try-it",
  label: "Try it",
  instruction:
    "Complete the gaps, correct or rewrite the cue sentence, then rebuild two full sentences without support.",
  tasks: [
    {
      exercise: "gap-fill",
      blocks: [
        {
          block: [
            {
              text: "I ",
            },
            {
              blank: ["look up to", "Look up to"],
            },
            {
              text: " people who remain principled when doing so comes at a genuine personal cost.",
            },
          ],
        },
        {
          block: [
            {
              text: "She is remarkably ",
            },
            {
              blank: ["clear-sighted", "Clear-sighted"],
            },
            {
              text: " yet ",
            },
            {
              blank: ["warm-hearted", "Warm-hearted"],
            },
            {
              text: ", a combination that makes others trust her judgment.",
            },
          ],
        },
      ],
    },
    {
      exercise: "transform",
      items: [
        {
          sentence: "I admire people who remain principled.",
          cue: "Rewrite with look up to.",
          answer: "I look up to people who remain principled.",
          explanation: "Look up to means admire.",
        },
      ],
    },
    {
      exercise: "unscramble",
      items: [
        {
          words: [
            "them.",
            "hiding",
            "of",
            "instead",
            "mistakes",
            "acknowledges",
            "model",
            "role",
            "A",
          ],
          answer: [
            "A",
            "role",
            "model",
            "acknowledges",
            "mistakes",
            "instead",
            "of",
            "hiding",
            "them.",
          ],
        },
        {
          words: [
            "unlikely.",
            "is",
            "recognition",
            "when",
            "up",
            "stepping",
            "of",
            "consists",
            "often",
            "heroism",
            "Everyday",
          ],
          answer: [
            "Everyday",
            "heroism",
            "often",
            "consists",
            "of",
            "stepping",
            "up",
            "when",
            "recognition",
            "is",
            "unlikely.",
          ],
        },
      ],
    },
  ],
} satisfies TryItData;
