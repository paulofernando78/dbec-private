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
              text: "The scarf is made of ",
            },
            {
              blank: ["silk", "Silk"],
            },
            {
              text: ".",
            },
          ],
        },
        {
          block: [
            {
              text: "The blue dress is ",
            },
            {
              blank: ["nicer than", "Nicer than"],
            },
            {
              text: " the black one.",
            },
          ],
        },
      ],
    },
    {
      exercise: "transform",
      items: [
        {
          sentence: "The blue dress is light.",
          cue: "Rewrite with the comparative of light and than the black one.",
          answer: "The blue dress is lighter than the black one.",
          explanation: "Add -er to short adjectives like light before than.",
        },
      ],
    },
    {
      exercise: "unscramble",
      items: [
        {
          words: ["one.", "blue", "the", "prefer", "I"],
          answer: ["I", "prefer", "the", "blue", "one."],
        },
        {
          words: [
            "one.",
            "blue",
            "the",
            "than",
            "stylish",
            "more",
            "is",
            "dress",
            "black",
            "The",
          ],
          answer: [
            "The",
            "black",
            "dress",
            "is",
            "more",
            "stylish",
            "than",
            "the",
            "blue",
            "one.",
          ],
        },
      ],
    },
  ],
} satisfies TryItData;
