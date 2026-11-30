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
              text: "Would you like to ",
            },
            {
              blank: ["go out", "Go out"],
            },
            {
              text: " on Friday?",
            },
          ],
        },
        {
          block: [
            {
              text: "I’d like to, but I ",
            },
            {
              blank: ["need to study", "Need to study"],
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
          sentence: "I have to work late.",
          cue: "Rewrite with need to.",
          answer: "I need to work late.",
          explanation:
            "Need to and have to are both followed by the base verb.",
        },
      ],
    },
    {
      exercise: "unscramble",
      items: [
        {
          words: ["seven?", "at", "meet", "to", "want", "you", "Do"],
          answer: ["Do", "you", "want", "to", "meet", "at", "seven?"],
        },
        {
          words: ["concert?", "a", "to", "go", "to", "like", "you", "Would"],
          answer: ["Would", "you", "like", "to", "go", "to", "a", "concert?"],
        },
      ],
    },
  ],
} satisfies TryItData;
