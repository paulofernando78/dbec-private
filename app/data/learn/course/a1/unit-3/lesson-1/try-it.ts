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
            { text: "Where are you from? — I’m " },
            { blank: ["from Quito", "From Quito"] },
            { text: "." },
          ],
        },
        {
          block: [
            { text: "I’m Brazilian. — I’m " },
            { blank: ["not Colombian", "Not Colombian"] },
            { text: "." },
          ],
        },
      ],
    },
    {
      exercise: "unscramble",
      items: [
        {
          words: ["Brazil.", "from", "I’m"],
          answer: ["I’m", "from", "Brazil."],
        },
        {
          words: ["Brazilian?", "you", "Are"],
          answer: ["Are", "you", "Brazilian?"],
        },
      ],
    },
  ],
} satisfies TryItData;
