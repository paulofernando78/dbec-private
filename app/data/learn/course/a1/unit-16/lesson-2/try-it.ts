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
            { text: "Do you " },
            { blank: ["want to go", "Want to go"] },
            { text: " to a concert on Saturday?" },
          ],
        },
        {
          block: [
            { text: "I’d like to, but I " },
            { blank: ["have to work", "Have to work"] },
            { text: "." },
          ],
        },
      ],
    },
    {
      exercise: "unscramble",
      items: [
        {
          words: ["lunch?", "have", "to", "like", "you", "Would"],
          answer: ["Would", "you", "like", "to", "have", "lunch?"],
        },
        {
          words: ["study.", "to", "need", "I", "but", "to,", "like", "I’d"],
          answer: ["I’d", "like", "to,", "but", "I", "need", "to", "study."],
        },
      ],
    },
  ],
} satisfies TryItData;
