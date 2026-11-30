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
            { text: "I’m " },
            { blank: ["going to visit", "Going to visit"] },
            { text: " my family." },
          ],
        },
        {
          block: [
            { text: "They’re " },
            { blank: ["going to arrive", "Going to arrive"] },
            { text: " at eight." },
          ],
        },
      ],
    },
    {
      exercise: "unscramble",
      items: [
        {
          words: ["home.", "stay", "to", "going", "I’m"],
          answer: ["I’m", "going", "to", "stay", "home."],
        },
        {
          words: ["lunch?", "make", "to", "going", "Leo", "Is"],
          answer: ["Is", "Leo", "going", "to", "make", "lunch?"],
        },
      ],
    },
  ],
} satisfies TryItData;
