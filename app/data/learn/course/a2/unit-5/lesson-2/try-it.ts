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
      showWordBank: true,
      blocks: [
        {
          block: [
            {
              text: "I have ",
            },
            {
              blank: ["a few", "A few"],
            },
            {
              text: " cousins.",
            },
          ],
        },
        {
          block: [
            {
              text: "I don’t have ",
            },
            {
              blank: ["any", "Any"],
            },
            {
              text: " brothers or sisters.",
            },
          ],
        },
      ],
    },
    {
      exercise: "transform",
      items: [
        {
          sentence: "I have some cousins.",
          cue: "Rewrite with a lot of.",
          answer: "I have a lot of cousins.",
          explanation:
            "Use a lot of with plural count nouns for a large number.",
        },
      ],
    },
    {
      exercise: "unscramble",
      items: [
        {
          words: ["have?", "you", "do", "cousins", "many", "How"],
          answer: ["How", "many", "cousins", "do", "you", "have?"],
        },
        {
          words: ["sisters.", "or", "brothers", "any", "have", "don’t", "I"],
          answer: ["I", "don’t", "have", "any", "brothers", "or", "sisters."],
        },
      ],
    },
  ],
} satisfies TryItData;
