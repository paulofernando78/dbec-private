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
            { text: "Where are my keys? — They’re " },
            { blank: ["on", "On"] },
            { text: " the desk." },
          ],
        },
        {
          block: [
            { text: "Where’s the charger? — It’s " },
            { blank: ["under the monitor", "Under the monitor"] },
            { text: "." },
          ],
        },
      ],
    },
    {
      exercise: "unscramble",
      items: [
        {
          words: ["card?", "ID", "your", "Where’s"],
          answer: ["Where’s", "your", "ID", "card?"],
        },
        {
          words: ["printer.", "the", "to", "next", "They’re"],
          answer: ["They’re", "next", "to", "the", "printer."],
        },
      ],
    },
  ],
} satisfies TryItData;
