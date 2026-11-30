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
              text: "Does she ",
            },
            {
              blank: ["play the piano", "Play the piano"],
            },
            {
              text: "?",
            },
          ],
        },
        {
          block: [
            {
              text: "Do you like this song? — Yes, I love ",
            },
            {
              blank: ["it", "It"],
            },
            {
              text: ".",
            },
          ],
        },
      ],
    },
    {
      exercise: "transform",
      items: [
        {
          sentence: "Yes, I like Imagine Dragons a lot.",
          cue: "Rewrite with the object pronoun them.",
          answer: "Yes, I like them a lot.",
          explanation:
            "Use them instead of repeating a plural noun or a group of people.",
        },
      ],
    },
    {
      exercise: "unscramble",
      items: [
        {
          words: ["like?", "you", "do", "music", "of", "kind", "What"],
          answer: ["What", "kind", "of", "music", "do", "you", "like?"],
        },
        {
          words: ["rap.", "like", "really", "I"],
          answer: ["I", "really", "like", "rap."],
        },
      ],
    },
  ],
} satisfies TryItData;
