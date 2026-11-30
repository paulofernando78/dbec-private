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
              text: "The suitcase lining is ",
            },
            {
              blank: ["torn", "Torn"],
            },
            {
              text: ". The car is ",
            },
            {
              blank: ["damaged", "Damaged"],
            },
            {
              text: ".",
            },
          ],
        },
        {
          block: [
            {
              text: "There’s ",
            },
            {
              blank: ["a tear", "A tear"],
            },
            {
              text: " in the lining and ",
            },
            {
              blank: ["a dent", "A dent"],
            },
            {
              text: " in the bumper.",
            },
          ],
        },
      ],
    },
    {
      exercise: "correct",
      items: [
        {
          sentence: "The coffee mug is chipping and my pants are staining.",
          answer: "The coffee mug is chipped and my pants are stained.",
          explanation:
            "Use the past participle as an adjective to describe a state, not the -ing form.",
        },
      ],
    },
    {
      exercise: "unscramble",
      items: [
        {
          words: [
            "damaged.",
            "is",
            "button",
            "power",
            "the",
            "and",
            "cracked",
            "is",
            "screen",
            "The",
          ],
          answer: [
            "The",
            "screen",
            "is",
            "cracked",
            "and",
            "the",
            "power",
            "button",
            "is",
            "damaged.",
          ],
        },
        {
          words: [
            "charging.",
            "isn’t",
            "battery",
            "the",
            "so",
            "bent,",
            "is",
            "charger",
            "The",
          ],
          answer: [
            "The",
            "charger",
            "is",
            "bent,",
            "so",
            "the",
            "battery",
            "isn’t",
            "charging.",
          ],
        },
      ],
    },
  ],
} satisfies TryItData;
