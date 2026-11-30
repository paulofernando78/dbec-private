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
            { text: "He’s the man " },
            { blank: ["in jeans", "In jeans"] },
            { text: "." },
          ],
        },
        {
          block: [
            { text: "They’re the ones " },
            { blank: ["on the couch", "On the couch"] },
            { text: "." },
          ],
        },
      ],
    },
    {
      exercise: "transform",
      items: [
        {
          sentence: "She is talking to Brooke.",
          cue: "Rewrite with the one.",
          answer: "She’s the one talking to Brooke.",
          explanation:
            "Use the one + verb-ing phrase to identify a person when the noun is understood.",
        },
      ],
    },
    {
      exercise: "unscramble",
      items: [
        {
          words: ["shirt.", "blue", "a", "wearing", "man", "the", "He’s"],
          answer: ["He’s", "the", "man", "wearing", "a", "blue", "shirt."],
        },
        {
          words: ["hair.", "black", "long", "with", "woman", "the", "She’s"],
          answer: ["She’s", "the", "woman", "with", "long", "black", "hair."],
        },
      ],
    },
  ],
} satisfies TryItData;
