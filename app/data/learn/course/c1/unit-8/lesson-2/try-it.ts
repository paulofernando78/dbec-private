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
              text: "It is ",
            },
            {
              blank: [
                "essential that sponsored content be identified",
                "Essential that sponsored content be identified",
              ],
            },
            {
              text: " clearly enough for audiences to recognize it.",
            },
          ],
        },
        {
          block: [
            {
              text: "The committee ",
            },
            {
              blank: [
                "recommended that advertisers disclose",
                "Recommended that advertisers disclose",
              ],
            },
            {
              text: " how personal data shapes individual offers.",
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
            "It is essential that sponsored content is identified clearly.",
          cue: "Rewrite with the subjunctive.",
          answer:
            "It is essential that sponsored content be identified clearly.",
          explanation:
            "The subjunctive uses the base form be after essential that.",
        },
      ],
    },
    {
      exercise: "unscramble",
      items: [
        {
          words: [
            "upgrade.",
            "to",
            "ought",
            "we",
            "that",
            "implies",
            "campaign",
            "The",
          ],
          answer: [
            "The",
            "campaign",
            "implies",
            "that",
            "we",
            "ought",
            "to",
            "upgrade.",
          ],
        },
        {
          words: [
            "scrutiny.",
            "to",
            "open",
            "remain",
            "should",
            "it",
            "but",
            "manipulative,",
            "be",
            "not",
            "need",
            "marketing",
            "Effective",
          ],
          answer: [
            "Effective",
            "marketing",
            "need",
            "not",
            "be",
            "manipulative,",
            "but",
            "it",
            "should",
            "remain",
            "open",
            "to",
            "scrutiny.",
          ],
        },
      ],
    },
  ],
} satisfies TryItData;
