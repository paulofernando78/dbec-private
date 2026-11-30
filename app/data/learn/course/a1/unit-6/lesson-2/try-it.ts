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
            { text: "I get up " },
            { blank: ["at seven", "At seven"] },
            { text: "." },
          ],
        },
        {
          block: [
            { text: "When do you " },
            { blank: ["visit your parents", "Visit your parents"] },
            { text: "? — On Sundays." },
          ],
        },
      ],
    },
    {
      exercise: "unscramble",
      items: [
        {
          words: ["home?", "leave", "you", "do", "time", "What"],
          answer: ["What", "time", "do", "you", "leave", "home?"],
        },
        {
          words: ["bus?", "the", "take", "he", "Does"],
          answer: ["Does", "he", "take", "the", "bus?"],
        },
      ],
    },
  ],
} satisfies TryItData;
