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
              text: "If I won a free plane ticket, I ",
            },
            {
              blank: ["would visit", "Would visit"],
            },
            {
              text: " New Zealand.",
            },
          ],
        },
        {
          block: [
            {
              text: "If I won a free plane ticket, I ",
            },
            {
              blank: ["could explore", "Could explore"],
            },
            {
              text: " both islands.",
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
            "If I win a free plane ticket, I will stay for three weeks.",
          cue: "Rewrite as an unreal situation with might.",
          answer: "If I won a free plane ticket, I might stay for three weeks.",
          explanation:
            "Use the simple past in the if clause and might + base verb for a less certain imagined result.",
        },
      ],
    },
    {
      exercise: "unscramble",
      items: [
        {
          words: [
            "shelter.",
            "animal",
            "an",
            "at",
            "regularly",
            "volunteer",
            "I’d",
            "time,",
            "free",
            "more",
            "had",
            "I",
            "If",
          ],
          answer: [
            "If",
            "I",
            "had",
            "more",
            "free",
            "time,",
            "I’d",
            "volunteer",
            "regularly",
            "at",
            "an",
            "animal",
            "shelter.",
          ],
        },
        {
          words: [
            "alone.",
            "travel",
            "wouldn’t",
            "I",
            "ticket,",
            "plane",
            "free",
            "a",
            "won",
            "I",
            "If",
          ],
          answer: [
            "If",
            "I",
            "won",
            "a",
            "free",
            "plane",
            "ticket,",
            "I",
            "wouldn’t",
            "travel",
            "alone.",
          ],
        },
      ],
    },
  ],
} satisfies TryItData;
