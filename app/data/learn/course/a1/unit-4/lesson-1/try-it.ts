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
            { text: "This is my jacket. — The jacket is " },
            { blank: ["mine", "Mine"] },
            { text: "." },
          ],
        },
        {
          block: [
            { text: "These are " },
            { blank: ["his shoes", "His shoes"] },
            { text: "." },
          ],
        },
      ],
    },
    {
      exercise: "unscramble",
      items: [
        {
          words: ["yours.", "is", "scarf", "The"],
          answer: ["The", "scarf", "is", "yours."],
        },
        {
          words: ["this?", "is", "jacket", "Whose"],
          answer: ["Whose", "jacket", "is", "this?"],
        },
      ],
    },
  ],
} satisfies TryItData;
