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
      blocks: [
        {
          block: [
            {
              text: "I ",
            },
            {
              blank: ["enjoy organizing", "Enjoy organizing"],
            },
            {
              text: " events.",
            },
          ],
        },
        {
          block: [
            {
              text: "I’m ",
            },
            {
              blank: ["good at explaining", "Good at explaining"],
            },
            {
              text: " new procedures.",
            },
          ],
        },
      ],
    },
    {
      exercise: "transform",
      items: [
        {
          sentence: "I don’t mind to answer late emails.",
          cue: "Rewrite with a gerund after don’t mind.",
          answer: "I don’t mind answering late emails.",
          explanation: "Don’t mind is followed by a gerund.",
        },
      ],
    },
    {
      exercise: "unscramble",
      items: [
        {
          words: ["meetings.", "long", "in", "sitting", "stand", "can’t", "I"],
          answer: ["I", "can’t", "stand", "sitting", "in", "long", "meetings."],
        },
        {
          words: [
            "budget.",
            "the",
            "managing",
            "in",
            "interested",
            "not",
            "I’m",
          ],
          answer: [
            "I’m",
            "not",
            "interested",
            "in",
            "managing",
            "the",
            "budget.",
          ],
        },
      ],
    },
  ],
} satisfies TryItData;
