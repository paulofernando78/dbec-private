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
              text: "She’s a dancer. She ",
            },
            {
              blank: ["works", "Works"],
            },
            {
              text: " at a dance company.",
            },
          ],
        },
        {
          block: [
            {
              text: "Where ",
            },
            {
              blank: ["does she work", "Does she work"],
            },
            {
              text: "?",
            },
          ],
        },
      ],
    },
    {
      exercise: "transform",
      items: [
        {
          sentence: "Amy is a dancer.",
          cue: "Rewrite with the simple present of work.",
          answer: "Amy works at a dance company.",
          explanation: "Add -s to the verb after he, she, or a singular name.",
        },
      ],
    },
    {
      exercise: "unscramble",
      items: [
        {
          words: ["do?", "Amy", "does", "What"],
          answer: ["What", "does", "Amy", "do?"],
        },
        {
          words: ["restaurant.", "a", "at", "work", "I"],
          answer: ["I", "work", "at", "a", "restaurant."],
        },
      ],
    },
  ],
} satisfies TryItData;
