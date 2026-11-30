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
      blocks: [
        {
          block: [
            { text: "There are " },
            { blank: ["too many", "Too many"] },
            { text: " cars downtown. There is " },
            { blank: ["too much", "Too much"] },
            { text: " pollution." },
          ],
        },
        {
          block: [
            { text: "There should be " },
            { blank: ["fewer", "Fewer"] },
            { text: " cars. There should be " },
            { blank: ["less", "Less"] },
            { text: " pollution." },
          ],
        },
      ],
    },
    {
      exercise: "transform",
      items: [
        {
          sentence: "There is too many traffic downtown.",
          cue: "Rewrite with too much.",
          answer: "There is too much traffic downtown.",
          explanation: "Use too much with a noncount noun such as traffic.",
        },
      ],
    },
    {
      exercise: "unscramble",
      items: [
        {
          words: ["night.", "at", "buses", "enough", "aren’t", "There"],
          answer: ["There", "aren’t", "enough", "buses", "at", "night."],
        },
        {
          words: ["transportation.", "public", "more", "needs", "city", "The"],
          answer: ["The", "city", "needs", "more", "public", "transportation."],
        },
      ],
    },
  ],
} satisfies TryItData;
