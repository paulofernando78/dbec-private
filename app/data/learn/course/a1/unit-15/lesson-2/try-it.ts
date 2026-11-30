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
            { text: "When " },
            { blank: ["did you move", "Did you move"] },
            { text: " to São Paulo?" },
          ],
        },
        {
          block: [
            { text: "How old " },
            { blank: ["were you", "Were you"] },
            { text: " in 2010?" },
          ],
        },
      ],
    },
    {
      exercise: "unscramble",
      items: [
        {
          words: ["do?", "mother", "your", "did", "What"],
          answer: ["What", "did", "your", "mother", "do?"],
        },
        {
          words: ["born?", "you", "were", "Where"],
          answer: ["Where", "were", "you", "born?"],
        },
      ],
    },
  ],
} satisfies TryItData;
