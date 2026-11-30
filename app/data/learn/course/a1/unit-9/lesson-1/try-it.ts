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
            { text: "Do we need any onions? — Yes. Let’s get " },
            { blank: ["some onions", "Some onions"] },
            { text: "." },
          ],
        },
        {
          block: [
            { text: "No. We " },
            { blank: ["don’t need", "Don’t need"] },
            { text: " any bananas." },
          ],
        },
      ],
    },
    {
      exercise: "unscramble",
      items: [
        {
          words: ["rice.", "some", "get", "Let’s"],
          answer: ["Let’s", "get", "some", "rice."],
        },
        {
          words: ["rice.", "any", "have", "don’t", "I"],
          answer: ["I", "don’t", "have", "any", "rice."],
        },
      ],
    },
  ],
} satisfies TryItData;
