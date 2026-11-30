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
            { text: "My hometown is " },
            { blank: ["fairly small", "Fairly small"] },
            { text: "." },
          ],
        },
        {
          block: [
            { text: "It’s " },
            { blank: ["lively and interesting", "Lively and interesting"] },
            { text: "." },
          ],
        },
      ],
    },
    {
      exercise: "transform",
      items: [
        {
          sentence: "Downtown is crowded. The parks are quiet.",
          cue: "Add a contrast at the end with though.",
          answer: "Downtown is crowded. The parks are quiet, though.",
          explanation:
            "Use though at the end of a statement to contrast it with the previous idea.",
        },
      ],
    },
    {
      exercise: "unscramble",
      items: [
        {
          words: ["quiet.", "and", "beautiful", "is", "town", "old", "The"],
          answer: ["The", "old", "town", "is", "beautiful", "and", "quiet."],
        },
        {
          words: [
            "quiet.",
            "are",
            "parks",
            "the",
            "but",
            "crowded,",
            "is",
            "Downtown",
          ],
          answer: [
            "Downtown",
            "is",
            "crowded,",
            "but",
            "the",
            "parks",
            "are",
            "quiet.",
          ],
        },
      ],
    },
  ],
} satisfies TryItData;
