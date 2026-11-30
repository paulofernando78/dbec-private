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
            { text: "Do they " },
            { blank: ["share a bedroom", "Share a bedroom"] },
            { text: "? — Yes, they do." },
          ],
        },
        {
          block: [
            { text: "Does it have " },
            { blank: ["an elevator", "An elevator"] },
            { text: "? — Yes, it does." },
          ],
        },
      ],
    },
    {
      exercise: "unscramble",
      items: [
        {
          words: ["house?", "a", "in", "live", "you", "Do"],
          answer: ["Do", "you", "live", "in", "a", "house?"],
        },
        {
          words: ["balcony?", "a", "have", "it", "Does"],
          answer: ["Does", "it", "have", "a", "balcony?"],
        },
      ],
    },
  ],
} satisfies TryItData;
