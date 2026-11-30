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
            { text: "Turn left " },
            { blank: ["on 46th Street", "On 46th Street"] },
            { text: "." },
          ],
        },
        {
          block: [
            { text: "How do I " },
            { blank: ["get to", "Get to"] },
            { text: " Times Square?" },
          ],
        },
      ],
    },
    {
      exercise: "unscramble",
      items: [
        {
          words: ["Broadway.", "up", "Walk"],
          answer: ["Walk", "up", "Broadway."],
        },
        {
          words: ["right.", "the", "on", "It’s"],
          answer: ["It’s", "on", "the", "right."],
        },
      ],
    },
  ],
} satisfies TryItData;
