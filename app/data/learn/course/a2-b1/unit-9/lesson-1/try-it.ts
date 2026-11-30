import type { TryItData } from "../../../lesson-step-types";

export const tryIt = {
  type: "try-it",
  slug: "try-it",
  label: "Try it",
  instruction:
    "Complete the gaps, rewrite the cue sentence, then build two sentences.",
  tasks: [
    {
      exercise: "gap-fill",
      blocks: [
        {
          block: [
            {
              text: "Ten years ago, the neighborhood ",
            },
            {
              blank: ["had", "Had"],
            },
            {
              text: " only one small market.",
            },
          ],
        },
        {
          block: [
            {
              text: "These days, local farmers ",
            },
            {
              blank: ["are selling", "Are selling"],
            },
            {
              text: " produce at a weekly street market.",
            },
          ],
        },
      ],
    },
    {
      exercise: "transform",
      items: [
        {
          sentence: "We walk several blocks to buy groceries every week.",
          cue: "Rewrite about the past with used to.",
          answer: "We used to walk several blocks to buy groceries.",
          explanation:
            "Use used to + base verb for a regular past action that is no longer true.",
        },
      ],
    },
    {
      exercise: "unscramble",
      items: [
        {
          words: [
            "app.",
            "an",
            "through",
            "groceries",
            "order",
            "residents",
            "many",
            "Now,",
          ],
          answer: [
            "Now,",
            "many",
            "residents",
            "order",
            "groceries",
            "through",
            "an",
            "app.",
          ],
        },
        {
          words: [
            "market.",
            "public",
            "larger",
            "a",
            "open",
            "will",
            "city",
            "the",
            "year,",
            "Next",
          ],
          answer: [
            "Next",
            "year,",
            "the",
            "city",
            "will",
            "open",
            "a",
            "larger",
            "public",
            "market.",
          ],
        },
      ],
    },
  ],
} satisfies TryItData;
