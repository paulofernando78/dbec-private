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
              text: "Her ",
            },
            {
              blank: ["long-term, evidence-based", "Long-term, evidence-based"],
            },
            {
              text: " campaign transformed an issue that policymakers had largely ignored.",
            },
          ],
        },
        {
          block: [
            {
              text: "Rather than pursuing the ",
            },
            {
              blank: ["highest-profile", "Highest-profile"],
            },
            {
              text: " opportunity, he focused on work with the greatest potential impact.",
            },
          ],
        },
      ],
    },
    {
      exercise: "transform",
      items: [
        {
          sentence: "Her campaign was long term and evidence based.",
          cue: "Rewrite with a compound adjective.",
          answer:
            "Her long-term, evidence-based campaign transformed the issue.",
          explanation: "Compound adjectives are hyphenated before the noun.",
        },
      ],
    },
    {
      exercise: "unscramble",
      items: [
        {
          words: [
            "recognition.",
            "gain",
            "project",
            "the",
            "did",
            "progress",
            "of",
            "years",
            "after",
            "Only",
          ],
          answer: [
            "Only",
            "after",
            "years",
            "of",
            "progress",
            "did",
            "the",
            "project",
            "gain",
            "recognition.",
          ],
        },
        {
          words: [
            "policy.",
            "national",
            "influenced",
            "she",
            "partnerships,",
            "building",
            "decade",
            "a",
            "spent",
            "Having",
          ],
          answer: [
            "Having",
            "spent",
            "a",
            "decade",
            "building",
            "partnerships,",
            "she",
            "influenced",
            "national",
            "policy.",
          ],
        },
      ],
    },
  ],
} satisfies TryItData;
