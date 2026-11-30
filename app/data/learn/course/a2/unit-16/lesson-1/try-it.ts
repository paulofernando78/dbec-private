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
            { text: "I " },
            { blank: ["wear contacts now", "Wear contacts now"] },
            { text: "." },
          ],
        },
        {
          block: [
            { text: "My new apartment is " },
            { blank: ["much quieter", "Much quieter"] },
            { text: "." },
          ],
        },
      ],
    },
    {
      exercise: "transform",
      items: [
        {
          sentence: "I started a new job last week.",
          cue: "Rewrite with I’ve just.",
          answer: "I’ve just started a new job.",
          explanation:
            "Use have/has + just + past participle for a recent change that is relevant now.",
        },
      ],
    },
    {
      exercise: "unscramble",
      items: [
        {
          words: ["ago.", "months", "two", "jobs", "changed", "I"],
          answer: ["I", "changed", "jobs", "two", "months", "ago."],
        },
        {
          words: ["now.", "longer", "is", "hair", "My"],
          answer: ["My", "hair", "is", "longer", "now."],
        },
      ],
    },
  ],
} satisfies TryItData;
