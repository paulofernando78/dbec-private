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
            { text: "Seoul has neighborhoods " },
            {
              blank: [
                "that offer lively nightlife",
                "That offer lively nightlife",
              ],
            },
            { text: "." },
          ],
        },
        {
          block: [
            { text: "October is the month " },
            {
              blank: [
                "when the autumn colors are at their best",
                "When the autumn colors are at their best",
              ],
            },
            { text: "." },
          ],
        },
      ],
    },
    {
      exercise: "transform",
      items: [
        {
          sentence:
            "Kyoto is famous for its temples. It is especially beautiful in the fall.",
          cue: "Combine the two sentences with a non-defining relative clause.",
          answer:
            "Kyoto, which is famous for its temples, is especially beautiful in the fall.",
          explanation:
            "A non-defining relative clause takes commas and cannot begin with that.",
        },
      ],
    },
    {
      exercise: "unscramble",
      items: [
        {
          words: [
            "fall.",
            "the",
            "in",
            "calmer",
            "be",
            "might",
            "temples,",
            "its",
            "for",
            "famous",
            "is",
            "which",
            "Kyoto,",
          ],
          answer: [
            "Kyoto,",
            "which",
            "is",
            "famous",
            "for",
            "its",
            "temples,",
            "might",
            "be",
            "calmer",
            "in",
            "the",
            "fall.",
          ],
        },
        {
          words: [
            "best.",
            "their",
            "at",
            "are",
            "colors",
            "autumn",
            "the",
            "when",
            "month",
            "the",
            "also",
            "is",
            "October",
          ],
          answer: [
            "October",
            "is",
            "also",
            "the",
            "month",
            "when",
            "the",
            "autumn",
            "colors",
            "are",
            "at",
            "their",
            "best.",
          ],
        },
      ],
    },
  ],
} satisfies TryItData;
