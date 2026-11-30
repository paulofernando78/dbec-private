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
            { blank: ["take the train", "Take the train"] },
            { text: ". — I don’t take the bus." },
          ],
        },
        {
          block: [
            { text: "She " },
            { blank: ["goes by bus", "Goes by bus"] },
            { text: ". — She doesn’t drive." },
          ],
        },
      ],
    },
    {
      exercise: "unscramble",
      items: [
        {
          words: ["bike.", "his", "rides", "He"],
          answer: ["He", "rides", "his", "bike."],
        },
        {
          words: ["subway.", "the", "use", "They"],
          answer: ["They", "use", "the", "subway."],
        },
      ],
    },
  ],
} satisfies TryItData;
