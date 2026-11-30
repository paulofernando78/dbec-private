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
              text: "How often do you exercise? — ",
            },
            {
              blank: ["twice a week", "Twice a week"],
            },
            {
              text: ".",
            },
          ],
        },
        {
          block: [
            {
              text: "I ",
            },
            {
              blank: ["always", "Always"],
            },
            {
              text: " exercise before work.",
            },
          ],
        },
      ],
    },
    {
      exercise: "transform",
      items: [
        {
          sentence: "I skip breakfast.",
          cue: "Rewrite with never before the main verb.",
          answer: "I never skip breakfast.",
          explanation:
            "Never goes before the main verb and means not at any time.",
        },
      ],
    },
    {
      exercise: "unscramble",
      items: [
        {
          words: ["exercise?", "you", "do", "often", "How"],
          answer: ["How", "often", "do", "you", "exercise?"],
        },
        {
          words: ["gym?", "the", "at", "spend", "you", "do", "long", "How"],
          answer: ["How", "long", "do", "you", "spend", "at", "the", "gym?"],
        },
      ],
    },
  ],
} satisfies TryItData;
