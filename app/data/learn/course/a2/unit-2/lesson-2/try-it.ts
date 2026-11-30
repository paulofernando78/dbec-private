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
              text: "I get up ",
            },
            {
              blank: ["at 7:00", "At 7:00"],
            },
            {
              text: ".",
            },
          ],
        },
        {
          block: [
            {
              text: "I work ",
            },
            {
              blank: ["on weekdays", "On weekdays"],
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
          sentence: "I have lunch at 12:00.",
          cue: "Rewrite with around.",
          answer: "I have lunch around 12:00.",
          explanation: "Use around before a time to mean approximately.",
        },
      ],
    },
    {
      exercise: "unscramble",
      items: [
        {
          words: ["morning.", "the", "in", "work", "I"],
          answer: ["I", "work", "in", "the", "morning."],
        },
        {
          words: ["Saturdays.", "on", "exercise", "I"],
          answer: ["I", "exercise", "on", "Saturdays."],
        },
      ],
    },
  ],
} satisfies TryItData;
