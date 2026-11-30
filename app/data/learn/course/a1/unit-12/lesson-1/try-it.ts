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
            { text: "What’s the matter? — I " },
            { blank: ["have a cold", "Have a cold"] },
            { text: "." },
          ],
        },
        {
          block: [
            { text: "How do you feel? — I feel " },
            { blank: ["terrible", "Terrible"] },
            { text: "." },
          ],
        },
      ],
    },
    {
      exercise: "unscramble",
      items: [
        {
          words: ["well.", "feel", "don’t", "I"],
          answer: ["I", "don’t", "feel", "well."],
        },
        {
          words: ["now.", "better", "feel", "I"],
          answer: ["I", "feel", "better", "now."],
        },
      ],
    },
  ],
} satisfies TryItData;
