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
              text: "My niece ",
            },
            {
              blank: ["is learning", "Is learning"],
            },
            {
              text: " the guitar.",
            },
          ],
        },
        {
          block: [
            {
              text: "Where ",
            },
            {
              blank: ["are you working", "Are you working"],
            },
            {
              text: " now?",
            },
          ],
        },
      ],
    },
    {
      exercise: "transform",
      items: [
        {
          sentence: "My parents study English this year.",
          cue: "Rewrite in the present continuous.",
          answer: "My parents are studying English this year.",
          explanation: "Use are + verb-ing with a plural subject.",
        },
      ],
    },
    {
      exercise: "unscramble",
      items: [
        {
          words: ["city?", "another", "in", "working", "sister", "your", "Is"],
          answer: ["Is", "your", "sister", "working", "in", "another", "city?"],
        },
        {
          words: ["doing?", "brother", "your", "is", "What"],
          answer: ["What", "is", "your", "brother", "doing?"],
        },
      ],
    },
  ],
} satisfies TryItData;
