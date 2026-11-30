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
              text: "I ",
            },
            {
              blank: ["play soccer", "Play soccer"],
            },
            {
              text: " after work.",
            },
          ],
        },
        {
          block: [
            {
              text: "I ",
            },
            {
              blank: ["go jogging", "Go jogging"],
            },
            {
              text: " in the park.",
            },
          ],
        },
      ],
    },
    {
      exercise: "transform",
      items: [
        {
          sentence: "I run in the park.",
          cue: "Rewrite with go + -ing.",
          answer: "I go running in the park.",
          explanation: "Use go with activities that end in -ing.",
        },
      ],
    },
    {
      exercise: "unscramble",
      items: [
        {
          words: ["gym.", "the", "at", "training", "weight", "do", "I"],
          answer: ["I", "do", "weight", "training", "at", "the", "gym."],
        },
        {
          words: ["home?", "at", "exercise", "you", "Do"],
          answer: ["Do", "you", "exercise", "at", "home?"],
        },
      ],
    },
  ],
} satisfies TryItData;
