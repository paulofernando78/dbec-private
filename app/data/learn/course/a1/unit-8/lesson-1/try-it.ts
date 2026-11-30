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
            { text: "What do you do? — I’m " },
            { blank: ["a chef", "A chef"] },
            { text: "." },
          ],
        },
        {
          block: [
            { text: "Where does he work? — " },
            { blank: ["At a hotel", "at a hotel"] },
            { text: "." },
          ],
        },
      ],
    },
    {
      exercise: "unscramble",
      items: [
        {
          words: ["work?", "you", "do", "Where"],
          answer: ["Where", "do", "you", "work?"],
        },
        {
          words: ["do?", "she", "does", "What"],
          answer: ["What", "does", "she", "do?"],
        },
      ],
    },
  ],
} satisfies TryItData;
