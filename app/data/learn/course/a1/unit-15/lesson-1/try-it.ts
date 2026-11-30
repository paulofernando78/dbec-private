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
            { blank: ["was born", "Was born"] },
            { text: " in Recife." },
          ],
        },
        {
          block: [
            { text: "We " },
            { blank: ["weren’t", "Weren’t"] },
            { text: " at home." },
          ],
        },
      ],
    },
    {
      exercise: "unscramble",
      items: [
        {
          words: ["Chile.", "in", "born", "were", "They"],
          answer: ["They", "were", "born", "in", "Chile."],
        },
        {
          words: ["yesterday?", "home", "at", "you", "Were"],
          answer: ["Were", "you", "at", "home", "yesterday?"],
        },
      ],
    },
  ],
} satisfies TryItData;
