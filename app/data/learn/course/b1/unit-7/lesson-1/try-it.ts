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
              text: "Our water supply ",
            },
            {
              blank: ["is being contaminated", "Is being contaminated"],
            },
            {
              text: " by toxic chemicals.",
            },
          ],
        },
        {
          block: [
            {
              text: "The roads ",
            },
            {
              blank: ["aren’t being repaired", "Aren’t being repaired"],
            },
            {
              text: " due to a lack of funding.",
            },
          ],
        },
      ],
    },
    {
      exercise: "transform",
      items: [
        {
          sentence: "Heavy traffic damages city streets.",
          cue: "Rewrite in the present continuous passive.",
          answer: "City streets are being damaged by heavy traffic.",
          explanation:
            "The present continuous passive is am/is/are + being + past participle.",
        },
      ],
    },
    {
      exercise: "unscramble",
      items: [
        {
          words: [
            "construction.",
            "illegal",
            "by",
            "destroyed",
            "been",
            "have",
            "habitats",
            "Several",
          ],
          answer: [
            "Several",
            "habitats",
            "have",
            "been",
            "destroyed",
            "by",
            "illegal",
            "construction.",
          ],
        },
        {
          words: [
            "waste.",
            "industrial",
            "by",
            "polluted",
            "been",
            "have",
            "rivers",
            "Local",
          ],
          answer: [
            "Local",
            "rivers",
            "have",
            "been",
            "polluted",
            "by",
            "industrial",
            "waste.",
          ],
        },
      ],
    },
  ],
} satisfies TryItData;
