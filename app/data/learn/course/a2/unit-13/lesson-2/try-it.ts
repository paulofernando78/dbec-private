import type { TryItData } from "../../../lesson-step-types";

export const tryIt = {
  type: "try-it",
  slug: "try-it",
  label: "Try it",
  instruction:
    "Complete the gaps, rewrite the cue sentence, then build two sentences.",
  tasks: [
    {
      exercise: "gap-fill",
      showWordBank: true,
      blocks: [
        {
          block: [
            { text: "What " },
            { blank: ["would you like", "Would you like"] },
            { text: "?" },
          ],
        },
        {
          block: [
            { text: "I’ll have " },
            { blank: ["sparkling water", "Sparkling water"] },
            { text: "." },
          ],
        },
      ],
    },
    {
      exercise: "transform",
      items: [
        {
          sentence: "I want the vegetable soup.",
          cue: "Rewrite as a polite order with I’d like.",
          answer: "I’d like the vegetable soup, please.",
          explanation:
            "Use I’d like + item, please, to make a polite request in a restaurant.",
        },
      ],
    },
    {
      exercise: "unscramble",
      items: [
        {
          words: ["drink?", "to", "like", "you", "would", "What"],
          answer: ["What", "would", "you", "like", "to", "drink?"],
        },
        {
          words: ["thanks.", "all,", "That’s"],
          answer: ["That’s", "all,", "thanks."],
        },
      ],
    },
  ],
} satisfies TryItData;
