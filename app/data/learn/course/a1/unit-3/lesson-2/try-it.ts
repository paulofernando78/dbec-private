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
            { text: "Who’s that? — She’s " },
            { blank: ["my cousin", "My cousin"] },
            { text: "." },
          ],
        },
        {
          block: [
            { text: "What’s she like? — She’s " },
            { blank: ["friendly and quiet", "Friendly and quiet"] },
            { text: "." },
          ],
        },
      ],
    },
    {
      exercise: "unscramble",
      items: [
        {
          words: ["she?", "is", "old", "How"],
          answer: ["How", "old", "is", "she?"],
        },
        {
          words: ["Chile.", "from", "They’re"],
          answer: ["They’re", "from", "Chile."],
        },
      ],
    },
  ],
} satisfies TryItData;
