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
              text: "You ",
            },
            {
              blank: ["should have asked", "Should have asked"],
            },
            {
              text: " your sister to help.",
            },
          ],
        },
        {
          block: [
            {
              text: "They ",
            },
            {
              blank: ["could have warned", "Could have warned"],
            },
            {
              text: " visitors about the closure.",
            },
          ],
        },
      ],
    },
    {
      exercise: "transform",
      items: [
        {
          sentence: "He used your car without asking.",
          cue: "Rewrite with shouldn’t have and the past participle.",
          answer: "He shouldn’t have used your car.",
          explanation:
            "Shouldn’t have + past participle criticizes an action that happened.",
        },
      ],
    },
    {
      exercise: "unscramble",
      items: [
        {
          words: [
            "entrance.",
            "the",
            "near",
            "signs",
            "more",
            "added",
            "have",
            "would",
            "I",
          ],
          answer: [
            "I",
            "would",
            "have",
            "added",
            "more",
            "signs",
            "near",
            "the",
            "entrance.",
          ],
        },
        {
          words: [
            "effectively.",
            "more",
            "handled",
            "been",
            "have",
            "might",
            "situation",
            "The",
          ],
          answer: [
            "The",
            "situation",
            "might",
            "have",
            "been",
            "handled",
            "more",
            "effectively.",
          ],
        },
      ],
    },
  ],
} satisfies TryItData;
