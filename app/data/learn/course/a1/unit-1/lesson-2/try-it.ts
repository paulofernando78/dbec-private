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
            { text: "What’s your " },
            { blank: ["phone number", "Phone number"] },
            { text: "?" },
          ],
        },
        {
          block: [
            { text: "Goodbye. " },
            { blank: ["See you soon", "see you soon"] },
            { text: "." },
          ],
        },
      ],
    },
    {
      exercise: "unscramble",
      items: [
        {
          words: ["address?", "email", "your", "What’s"],
          answer: ["What’s", "your", "email", "address?"],
        },
        {
          words: ["5510-8246.", "It’s"],
          answer: ["It’s", "5510-8246."],
        },
      ],
    },
  ],
} satisfies TryItData;
