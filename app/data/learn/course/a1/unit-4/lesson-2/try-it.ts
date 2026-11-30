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
            { text: "I’m " },
            { blank: ["wearing a raincoat", "Wearing a raincoat"] },
            { text: ". — I’m not wearing a hat." },
          ],
        },
        {
          block: [
            { text: "It’s raining. — It " },
            { blank: ["isn’t snowing", "Isn’t snowing"] },
            { text: "." },
          ],
        },
      ],
    },
    {
      exercise: "unscramble",
      items: [
        {
          words: ["sweater.", "a", "wearing", "She’s"],
          answer: ["She’s", "wearing", "a", "sweater."],
        },
        {
          words: ["gloves.", "wearing", "He’s"],
          answer: ["He’s", "wearing", "gloves."],
        },
      ],
    },
  ],
} satisfies TryItData;
