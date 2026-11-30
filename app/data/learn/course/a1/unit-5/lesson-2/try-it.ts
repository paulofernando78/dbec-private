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
            { text: "What are you doing? — I’m " },
            { blank: ["studying English", "Studying English"] },
            { text: "." },
          ],
        },
        {
          block: [
            { text: "What’s Eva doing? — She’s " },
            { blank: ["sleeping", "Sleeping"] },
            { text: "." },
          ],
        },
      ],
    },
    {
      exercise: "unscramble",
      items: [
        {
          words: ["doing?", "you", "are", "What"],
          answer: ["What", "are", "you", "doing?"],
        },
        {
          words: ["working.", "They’re"],
          answer: ["They’re", "working."],
        },
      ],
    },
  ],
} satisfies TryItData;
