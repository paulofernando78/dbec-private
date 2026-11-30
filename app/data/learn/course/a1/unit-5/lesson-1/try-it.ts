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
            { text: "What time is it? — It’s " },
            { blank: ["seven o’clock", "Seven o’clock"] },
            { text: "." },
          ],
        },
        {
          block: [
            { text: "It’s " },
            { blank: ["seven fifteen", "Seven fifteen"] },
            { text: ". — It’s six thirty." },
          ],
        },
      ],
    },
    {
      exercise: "unscramble",
      items: [
        {
          words: ["it?", "is", "time", "What"],
          answer: ["What", "time", "is", "it?"],
        },
        {
          words: ["forty-five.", "ten", "It’s"],
          answer: ["It’s", "ten", "forty-five."],
        },
      ],
    },
  ],
} satisfies TryItData;
