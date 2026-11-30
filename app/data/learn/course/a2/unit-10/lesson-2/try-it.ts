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
            { text: "I’ve lived here " },
            { blank: ["for three years", "For three years"] },
            { text: "." },
          ],
        },
        {
          block: [
            { text: "Have you ever " },
            { blank: ["eaten Cuban food", "Eaten Cuban food"] },
            { text: "?" },
          ],
        },
      ],
    },
    {
      exercise: "transform",
      items: [
        {
          sentence: "I started working at the hotel last year.",
          cue: "Rewrite with since and the present perfect.",
          answer: "I’ve worked at the hotel since last year.",
          explanation:
            "Use the present perfect + since + the starting point of a situation that continues now.",
        },
      ],
    },
    {
      exercise: "unscramble",
      items: [
        {
          words: ["Orlando?", "in", "lived", "you", "have", "long", "How"],
          answer: ["How", "long", "have", "you", "lived", "in", "Orlando?"],
        },
        {
          words: ["week.", "last", "alligator", "an", "saw", "I"],
          answer: ["I", "saw", "an", "alligator", "last", "week."],
        },
      ],
    },
  ],
} satisfies TryItData;
