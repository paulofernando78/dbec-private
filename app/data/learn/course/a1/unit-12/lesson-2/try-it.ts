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
            { blank: ["Rest", "rest"] },
            { text: " at home and drink warm tea." },
          ],
        },
        {
          block: [
            { blank: ["Don’t go", "don’t go"] },
            { text: " to work today." },
          ],
        },
      ],
    },
    {
      exercise: "unscramble",
      items: [
        {
          words: ["medicine.", "your", "Take"],
          answer: ["Take", "your", "medicine."],
        },
        {
          words: ["cold.", "the", "in", "outside", "stay", "Don’t"],
          answer: ["Don’t", "stay", "outside", "in", "the", "cold."],
        },
      ],
    },
  ],
} satisfies TryItData;
