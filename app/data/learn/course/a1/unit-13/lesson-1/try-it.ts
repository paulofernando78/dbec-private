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
            { text: "The bank is " },
            { blank: ["across from", "Across from"] },
            { text: " the supermarket." },
          ],
        },
        {
          block: [
            { text: "The drugstore is " },
            { blank: ["next to", "Next to"] },
            { text: " the bookstore." },
          ],
        },
      ],
    },
    {
      exercise: "unscramble",
      items: [
        {
          words: ["Street.", "Pine", "on", "is", "bookstore", "The"],
          answer: ["The", "bookstore", "is", "on", "Pine", "Street."],
        },
        {
          words: ["medicine?", "cold", "buy", "I", "can", "Where"],
          answer: ["Where", "can", "I", "buy", "cold", "medicine?"],
        },
      ],
    },
  ],
} satisfies TryItData;
