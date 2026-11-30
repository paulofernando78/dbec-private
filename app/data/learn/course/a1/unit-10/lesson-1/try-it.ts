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
            { text: "What sports " },
            { blank: ["do you play", "Do you play"] },
            { text: "? — I play tennis and volleyball." },
          ],
        },
        {
          block: [
            { text: "How often do you practice? — " },
            { blank: ["Three times", "three times"] },
            { text: " a week." },
          ],
        },
      ],
    },
    {
      exercise: "unscramble",
      items: [
        {
          words: ["with?", "tennis", "play", "you", "do", "Who"],
          answer: ["Who", "do", "you", "play", "tennis", "with?"],
        },
        {
          words: ["practice?", "you", "do", "When"],
          answer: ["When", "do", "you", "practice?"],
        },
      ],
    },
  ],
} satisfies TryItData;
