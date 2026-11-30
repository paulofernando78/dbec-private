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
            { text: "I " },
            { blank: ["always", "Always"] },
            { text: " drink water with lunch. (100%)" },
          ],
        },
        {
          block: [
            { text: "I " },
            { blank: ["hardly ever", "Hardly ever"] },
            { text: " eat candy." },
          ],
        },
      ],
    },
    {
      exercise: "unscramble",
      items: [
        {
          words: ["home.", "at", "cook", "usually", "I"],
          answer: ["I", "usually", "cook", "at", "home."],
        },
        {
          words: ["soda.", "drink", "never", "I"],
          answer: ["I", "never", "drink", "soda."],
        },
      ],
    },
  ],
} satisfies TryItData;
