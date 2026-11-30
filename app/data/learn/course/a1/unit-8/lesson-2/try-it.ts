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
            { text: "Her job " },
            { blank: ["is tiring", "Is tiring"] },
            { text: "." },
          ],
        },
        {
          block: [
            { text: "That " },
            { blank: ["sounds interesting", "Sounds interesting"] },
            { text: "." },
          ],
        },
      ],
    },
    {
      exercise: "unscramble",
      items: [
        {
          words: ["rewarding.", "is", "nurse", "a", "Being"],
          answer: ["Being", "a", "nurse", "is", "rewarding."],
        },
        {
          words: ["interesting.", "is", "job", "My"],
          answer: ["My", "job", "is", "interesting."],
        },
      ],
    },
  ],
} satisfies TryItData;
