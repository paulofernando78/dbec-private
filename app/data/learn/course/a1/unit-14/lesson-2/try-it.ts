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
            { blank: ["bought", "Bought"] },
            { text: " some souvenirs." },
          ],
        },
        {
          block: [
            { text: "They " },
            { blank: ["didn’t fly", "Didn’t fly"] },
            { text: " to Salvador." },
          ],
        },
      ],
    },
    {
      exercise: "unscramble",
      items: [
        {
          words: ["train.", "the", "took", "She"],
          answer: ["She", "took", "the", "train."],
        },
        {
          words: ["trip?", "the", "enjoy", "you", "Did"],
          answer: ["Did", "you", "enjoy", "the", "trip?"],
        },
      ],
    },
  ],
} satisfies TryItData;
