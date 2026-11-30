import type { TryItData } from "../../../lesson-step-types";

export const tryIt = {
  type: "try-it",
  slug: "try-it",
  label: "Try it",
  instruction:
    "Complete the gaps, correct or rewrite the cue sentence, then rebuild two full sentences without support.",
  tasks: [
    {
      exercise: "gap-fill",
      blocks: [
        {
          block: [
            {
              blank: ["Can I borrow", "can I borrow"],
            },
            {
              text: " your truck, please?",
            },
          ],
        },
        {
          block: [
            {
              text: "Would you mind ",
            },
            {
              blank: ["helping me", "Helping me"],
            },
            {
              text: " on Sunday?",
            },
          ],
        },
      ],
    },
    {
      exercise: "correct",
      items: [
        {
          sentence: "Could you borrow me your truck, please?",
          answer: "Could you lend me your truck, please?",
          explanation:
            "Lend means to give something temporarily; borrow means to take something temporarily.",
        },
      ],
    },
    {
      exercise: "unscramble",
      items: [
        {
          words: [
            "move.",
            "me",
            "help",
            "could",
            "you",
            "if",
            "wondering",
            "was",
            "I",
          ],
          answer: [
            "I",
            "was",
            "wondering",
            "if",
            "you",
            "could",
            "help",
            "me",
            "move.",
          ],
        },
        {
          words: [
            "afternoon?",
            "this",
            "desk",
            "your",
            "use",
            "I",
            "if",
            "right",
            "all",
            "it",
            "Is",
          ],
          answer: [
            "Is",
            "it",
            "all",
            "right",
            "if",
            "I",
            "use",
            "your",
            "desk",
            "this",
            "afternoon?",
          ],
        },
      ],
    },
  ],
} satisfies TryItData;
