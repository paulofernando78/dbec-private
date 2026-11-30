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
              text: "The footage ",
            },
            {
              blank: [
                "is believed to have been manipulated",
                "Is believed to have been manipulated",
              ],
            },
            {
              text: " before it circulated online.",
            },
          ],
        },
        {
          block: [
            {
              text: "The witness ",
            },
            {
              blank: [
                "was alleged to have invented",
                "Was alleged to have invented",
              ],
            },
            {
              text: " key details in order to attract publicity.",
            },
          ],
        },
      ],
    },
    {
      exercise: "transform",
      items: [
        {
          sentence: "People believe the footage was manipulated.",
          cue: "Rewrite with a passive reporting clause and a perfect infinitive.",
          answer: "The footage is believed to have been manipulated.",
          explanation:
            "The passive reporting structure uses be believed to have + past participle.",
        },
      ],
    },
    {
      exercise: "unscramble",
      items: [
        {
          words: [
            "edited.",
            "been",
            "have",
            "to",
            "believed",
            "is",
            "footage",
            "The",
          ],
          answer: [
            "The",
            "footage",
            "is",
            "believed",
            "to",
            "have",
            "been",
            "edited.",
          ],
        },
        {
          words: [
            "durable.",
            "proved",
            "has",
            "influence",
            "its",
            "yet",
            "debunked,",
            "was",
            "story",
            "The",
          ],
          answer: [
            "The",
            "story",
            "was",
            "debunked,",
            "yet",
            "its",
            "influence",
            "has",
            "proved",
            "durable.",
          ],
        },
      ],
    },
  ],
} satisfies TryItData;
