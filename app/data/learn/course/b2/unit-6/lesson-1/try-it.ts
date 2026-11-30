import type { TryItData } from "../../../lesson-step-types";

export const tryIt = {
  type: "try-it",
  slug: "try-it",
  label: "Try it",
  instruction:
    "Complete the gaps, rewrite the cue sentence, then rebuild two full sentences without support.",
  tasks: [
    {
      exercise: "gap-fill",
      blocks: [
        {
          block: [
            {
              text: "A severe storm ",
            },
            {
              blank: ["has caused", "Has caused"],
            },
            {
              text: " flooding across the region.",
            },
          ],
        },
        {
          block: [
            {
              text: "The storm ",
            },
            {
              blank: ["reached", "Reached"],
            },
            {
              text: " the coast late last night.",
            },
          ],
        },
      ],
    },
    {
      exercise: "transform",
      items: [
        {
          sentence: "Rescue teams have evacuated the village.",
          cue: "Rewrite with the finished time reference yesterday.",
          answer: "Rescue teams evacuated the village yesterday.",
          explanation:
            "A finished time reference such as yesterday takes the simple past.",
        },
      ],
    },
    {
      exercise: "unscramble",
      items: [
        {
          words: [
            "complete.",
            "was",
            "evacuation",
            "the",
            "that",
            "morning",
            "this",
            "said",
            "Officials",
          ],
          answer: [
            "Officials",
            "said",
            "this",
            "morning",
            "that",
            "the",
            "evacuation",
            "was",
            "complete.",
          ],
        },
        {
          words: [
            "ago.",
            "hour",
            "an",
            "warning",
            "another",
            "issued",
            "service",
            "weather",
            "The",
          ],
          answer: [
            "The",
            "weather",
            "service",
            "issued",
            "another",
            "warning",
            "an",
            "hour",
            "ago.",
          ],
        },
      ],
    },
  ],
} satisfies TryItData;
