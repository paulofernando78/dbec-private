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
              blank: [
                "Provided that expectations remain transparent",
                "provided that expectations remain transparent",
              ],
            },
            {
              text: ", considerable autonomy can improve both motivation and accountability.",
            },
          ],
        },
        {
          block: [
            {
              blank: [
                "Even if a company offers generous benefits",
                "even if a company offers generous benefits",
              ],
            },
            {
              text: ", poor management will eventually undermine retention.",
            },
          ],
        },
      ],
    },
    {
      exercise: "transform",
      items: [
        {
          sentence:
            "If expectations remain transparent, autonomy improves motivation.",
          cue: "Rewrite with provided that.",
          answer:
            "Provided that expectations remain transparent, autonomy improves motivation.",
          explanation: "Provided that introduces a firm condition.",
        },
      ],
    },
    {
      exercise: "unscramble",
      items: [
        {
          words: [
            "retention.",
            "undermines",
            "management",
            "poor",
            "improve,",
            "benefits",
            "if",
            "Even",
          ],
          answer: [
            "Even",
            "if",
            "benefits",
            "improve,",
            "poor",
            "management",
            "undermines",
            "retention.",
          ],
        },
        {
          words: [
            "decisions.",
            "challenge",
            "people",
            "as",
            "insofar",
            "succeeds",
            "workplace",
            "resilient",
            "A",
          ],
          answer: [
            "A",
            "resilient",
            "workplace",
            "succeeds",
            "insofar",
            "as",
            "people",
            "challenge",
            "decisions.",
          ],
        },
      ],
    },
  ],
} satisfies TryItData;
