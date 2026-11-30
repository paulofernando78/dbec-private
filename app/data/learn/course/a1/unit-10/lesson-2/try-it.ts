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
            { blank: ["can play", "Can play"] },
            { text: " the guitar." },
          ],
        },
        {
          block: [
            { text: "He " },
            { blank: ["can’t dance", "Can’t dance"] },
            { text: " at all." },
          ],
        },
      ],
    },
    {
      exercise: "unscramble",
      items: [
        {
          words: ["swim?", "you", "Can"],
          answer: ["Can", "you", "swim?"],
        },
        {
          words: ["do?", "Leo", "can", "What"],
          answer: ["What", "can", "Leo", "do?"],
        },
      ],
    },
  ],
} satisfies TryItData;
