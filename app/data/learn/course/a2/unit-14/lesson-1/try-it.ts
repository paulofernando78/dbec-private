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
            { text: "Australia is " },
            { blank: ["larger than", "Larger than"] },
            { text: " Mexico." },
          ],
        },
        {
          block: [
            { text: "Everest is " },
            { blank: ["the highest", "The highest"] },
            { text: " mountain in the world." },
          ],
        },
      ],
    },
    {
      exercise: "transform",
      items: [
        {
          sentence: "Russia is a very large country.",
          cue: "Rewrite with the superlative of large.",
          answer: "Russia is the largest country.",
          explanation:
            "Use the + adjective-est to compare one place with all others in a group.",
        },
      ],
    },
    {
      exercise: "unscramble",
      items: [
        {
          words: [
            "rainforest.",
            "Congo",
            "the",
            "than",
            "larger",
            "is",
            "Amazon",
            "The",
          ],
          answer: [
            "The",
            "Amazon",
            "is",
            "larger",
            "than",
            "the",
            "Congo",
            "rainforest.",
          ],
        },
        {
          words: ["B.", "City", "than", "crowded", "more", "is", "A", "City"],
          answer: ["City", "A", "is", "more", "crowded", "than", "City", "B."],
        },
      ],
    },
  ],
} satisfies TryItData;
