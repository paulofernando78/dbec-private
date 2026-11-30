import type { TryItData } from "../../../lesson-step-types";

export const tryIt = {
  type: "try-it",
  slug: "try-it",
  label: "Try it",
  instruction:
    "Complete the gaps with the words in the box, then build two sentences.",
  tasks: [
    {
      exercise: "gap-fill",
      showWordBank: true,
      blocks: [
        {
          block: [
            { text: "There’s " },
            { blank: ["a desk", "A desk"] },
            { text: " in the bedroom." },
          ],
        },
        {
          block: [
            { text: "There are " },
            { blank: ["two lamps", "Two lamps"] },
            { text: " in the living room." },
          ],
        },
      ],
    },
    {
      exercise: "unscramble",
      items: [
        {
          words: ["kitchen.", "the", "in", "rug", "a", "isn’t", "There"],
          answer: ["There", "isn’t", "a", "rug", "in", "the", "kitchen."],
        },
        {
          words: ["table?", "coffee", "a", "there", "Is"],
          answer: ["Is", "there", "a", "coffee", "table?"],
        },
      ],
    },
  ],
} satisfies TryItData;
