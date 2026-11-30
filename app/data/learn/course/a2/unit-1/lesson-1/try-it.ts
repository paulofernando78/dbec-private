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
              text: "I’m from Brazil, and he is ",
            },
            {
              blank: ["my classmate", "My classmate"],
            },
            {
              text: ".",
            },
          ],
        },
        {
          block: [
            {
              text: "Ana is ",
            },
            {
              blank: ["our teacher", "Our teacher"],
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
          sentence: "She is my classmate, Leo.",
          cue: "Rewrite with the contraction of is.",
          answer: "She’s my classmate, Leo.",
          explanation: "Use the contraction she’s for she is in conversation.",
        },
      ],
    },
    {
      exercise: "unscramble",
      items: [
        {
          words: ["from?", "you", "are", "Where"],
          answer: ["Where", "are", "you", "from?"],
        },
        {
          words: ["Brazil.", "from", "I’m"],
          answer: ["I’m", "from", "Brazil."],
        },
      ],
    },
  ],
} satisfies TryItData;
