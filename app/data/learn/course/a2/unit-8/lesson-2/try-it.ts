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
            {
              text: "Are there many restaurants? — Yes, there are ",
            },
            {
              blank: ["a lot", "A lot"],
            },
            {
              text: ".",
            },
          ],
        },
        {
          block: [
            {
              text: "There isn’t ",
            },
            {
              blank: ["much traffic", "Much traffic"],
            },
            {
              text: " at night.",
            },
          ],
        },
      ],
    },
    {
      exercise: "transform",
      items: [
        {
          sentence: "There is a little crime.",
          cue: "Rewrite with not much.",
          answer: "There isn’t much crime.",
          explanation:
            "Use not much with noncount nouns to mean a small amount.",
        },
      ],
    },
    {
      exercise: "unscramble",
      items: [
        {
          words: ["there?", "are", "restaurants", "many", "How"],
          answer: ["How", "many", "restaurants", "are", "there?"],
        },
        {
          words: ["suburbs.", "the", "in", "cafés", "few", "a", "are", "There"],
          answer: [
            "There",
            "are",
            "a",
            "few",
            "cafés",
            "in",
            "the",
            "suburbs.",
          ],
        },
      ],
    },
  ],
} satisfies TryItData;
