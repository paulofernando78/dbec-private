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
              blank: ["A great deal of", "a great deal of"],
            },
            {
              text: " informal language ",
            },
            {
              blank: ["is", "Is"],
            },
            {
              text: " systematic, even when traditional guides label it incorrect.",
            },
          ],
        },
        {
          block: [
            {
              blank: ["Neither", "neither"],
            },
            {
              text: " regional variation ",
            },
            {
              blank: ["nor", "Nor"],
            },
            {
              text: " conversational grammar ",
            },
            {
              blank: ["is", "Is"],
            },
            {
              text: " evidence of careless thinking.",
            },
          ],
        },
      ],
    },
    {
      exercise: "correct",
      items: [
        {
          sentence:
            "The majority of speakers adjusts their language instinctively.",
          answer:
            "The majority of speakers adjust their language instinctively.",
          explanation: "The majority of + plural noun takes a plural verb.",
        },
      ],
    },
    {
      exercise: "unscramble",
      items: [
        {
          words: [
            "instinctively.",
            "adjust",
            "speakers",
            "of",
            "majority",
            "The",
          ],
          answer: [
            "The",
            "majority",
            "of",
            "speakers",
            "adjust",
            "instinctively.",
          ],
        },
        {
          words: [
            "assume.",
            "people",
            "most",
            "than",
            "smaller",
            "is",
            "rules",
            "of",
            "number",
            "The",
          ],
          answer: [
            "The",
            "number",
            "of",
            "rules",
            "is",
            "smaller",
            "than",
            "most",
            "people",
            "assume.",
          ],
        },
      ],
    },
  ],
} satisfies TryItData;
