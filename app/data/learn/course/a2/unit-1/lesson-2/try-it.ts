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
              text: "Is chemistry your ",
            },
            {
              blank: ["favorite subject", "Favorite subject"],
            },
            {
              text: "?",
            },
          ],
        },
        {
          block: [
            {
              text: "No, ",
            },
            {
              blank: ["it isn’t", "It isn’t"],
            },
            {
              text: ". My favorite subject is biology.",
            },
          ],
        },
      ],
    },
    {
      exercise: "transform",
      items: [
        {
          sentence: "Your classes are interesting.",
          cue: "Rewrite as a Yes/No question with be.",
          answer: "Are your classes interesting?",
          explanation:
            "Put are before the subject to make a Yes/No question with be.",
        },
      ],
    },
    {
      exercise: "unscramble",
      items: [
        {
          words: ["class?", "after", "free", "you", "Are"],
          answer: ["Are", "you", "free", "after", "class?"],
        },
        {
          words: ["subject?", "favorite", "your", "biology", "Is"],
          answer: ["Is", "biology", "your", "favorite", "subject?"],
        },
      ],
    },
  ],
} satisfies TryItData;
