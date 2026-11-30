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
              text: "You could improve your accent ",
            },
            {
              blank: ["by watching movies", "By watching movies"],
            },
            {
              text: ".",
            },
          ],
        },
        {
          block: [
            {
              text: "I learn new words best ",
            },
            {
              blank: [
                "by writing them down and reviewing them",
                "By writing them down and reviewing them",
              ],
            },
            {
              text: " many times.",
            },
          ],
        },
      ],
    },
    {
      exercise: "transform",
      items: [
        {
          sentence: "She practiced with a partner and became more confident.",
          cue: "Rewrite with by + gerund.",
          answer: "She became more confident by practicing with a partner.",
          explanation:
            "By + gerund explains the method used to achieve a result.",
        },
      ],
    },
    {
      exercise: "unscramble",
      items: [
        {
          words: [
            "sentences.",
            "meaningful",
            "in",
            "it",
            "using",
            "by",
            "vocabulary",
            "remember",
            "I",
          ],
          answer: [
            "I",
            "remember",
            "vocabulary",
            "by",
            "using",
            "it",
            "in",
            "meaningful",
            "sentences.",
          ],
        },
        {
          words: [
            "mistakes.",
            "your",
            "reviewing",
            "by",
            "accuracy",
            "your",
            "improve",
            "can",
            "You",
          ],
          answer: [
            "You",
            "can",
            "improve",
            "your",
            "accuracy",
            "by",
            "reviewing",
            "your",
            "mistakes.",
          ],
        },
      ],
    },
  ],
} satisfies TryItData;
