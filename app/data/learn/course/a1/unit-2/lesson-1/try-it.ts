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
            { text: "This laptop is " },
            { blank: ["on", "On"] },
            { text: " the desk." },
          ],
        },
        {
          block: [
            { text: "These plants are " },
            { blank: ["behind", "Behind"] },
            { text: " the desk." },
          ],
        },
      ],
    },
    {
      exercise: "unscramble",
      items: [
        {
          words: ["laptop.", "a", "It’s"],
          answer: ["It’s", "a", "laptop."],
        },
        {
          words: ["these?", "are", "What"],
          answer: ["What", "are", "these?"],
        },
      ],
    },
  ],
} satisfies TryItData;
