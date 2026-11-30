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
              text: "Portuguese ",
            },
            {
              blank: ["is spoken", "Is spoken"],
            },
            {
              text: " in Brazil.",
            },
          ],
        },
        {
          block: [
            {
              text: "Coffee ",
            },
            {
              blank: ["is grown", "Is grown"],
            },
            {
              text: " in Colombia.",
            },
          ],
        },
      ],
    },
    {
      exercise: "transform",
      items: [
        {
          sentence: "Many homes use geothermal energy in Iceland.",
          cue: "Rewrite in the present passive without by.",
          answer: "Geothermal energy is used in many Icelandic homes.",
          explanation:
            "Omit by when the person or group performing the action is general or unimportant.",
        },
      ],
    },
    {
      exercise: "unscramble",
      items: [
        {
          words: ["Brazil.", "in", "spoken", "is", "Portuguese"],
          answer: ["Portuguese", "is", "spoken", "in", "Brazil."],
        },
        {
          words: ["regions.", "several", "in", "grown", "is", "Coffee"],
          answer: ["Coffee", "is", "grown", "in", "several", "regions."],
        },
      ],
    },
  ],
} satisfies TryItData;
