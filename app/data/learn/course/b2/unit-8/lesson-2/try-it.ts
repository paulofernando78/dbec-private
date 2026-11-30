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
            { text: "The team will " },
            { blank: ["explore alternatives", "Explore alternatives"] },
            { text: " before it makes a decision." },
          ],
        },
        {
          block: [
            { text: "The app could collect demand information, " },
            {
              blank: [
                "which would help the kitchen plan accurately",
                "Which would help the kitchen plan accurately",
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
            "The cafeteria discards hundreds of meals. This creates unnecessary waste.",
          cue: "Join the two sentences with a non-defining relative clause.",
          answer:
            "The cafeteria discards hundreds of meals, which creates unnecessary waste.",
          explanation:
            "Use which to comment on the meaning of the whole preceding clause.",
        },
      ],
    },
    {
      exercise: "unscramble",
      items: [
        {
          words: [
            "accurately.",
            "plan",
            "kitchen",
            "the",
            "help",
            "would",
            "which",
            "information,",
            "demand",
            "collect",
            "could",
            "app",
            "The",
          ],
          answer: [
            "The",
            "app",
            "could",
            "collect",
            "demand",
            "information,",
            "which",
            "would",
            "help",
            "the",
            "kitchen",
            "plan",
            "accurately.",
          ],
        },
        {
          words: [
            "costs.",
            "disposal",
            "lower",
            "also",
            "would",
            "which",
            "waste,",
            "reduce",
            "would",
            "That",
          ],
          answer: [
            "That",
            "would",
            "reduce",
            "waste,",
            "which",
            "would",
            "also",
            "lower",
            "disposal",
            "costs.",
          ],
        },
      ],
    },
  ],
} satisfies TryItData;
