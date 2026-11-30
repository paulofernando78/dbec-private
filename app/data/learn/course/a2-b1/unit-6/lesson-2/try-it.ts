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
              text: "Could you turn down the television, please? — Would you mind ",
            },
            { blank: ["turning down", "Turning down"] },
            { text: " the television?" },
          ],
        },
        {
          block: [
            {
              text: "Would you please move your shoes away from the doorway? — Would you mind ",
            },
            { blank: ["not leaving", "Not leaving"] },
            { text: " your shoes by the doorway?" },
          ],
        },
      ],
    },
    {
      exercise: "transform",
      items: [
        {
          sentence: "Could you close the window?",
          cue: "Rewrite as a polite request with Would you mind.",
          answer: "Would you mind closing the window?",
          explanation: "Would you mind is followed by a gerund.",
        },
      ],
    },
    {
      exercise: "unscramble",
      items: [
        {
          words: ["all.", "at", "not", "No,"],
          answer: ["No,", "not", "at", "all."],
        },
        {
          words: [
            "down?",
            "television",
            "the",
            "turning",
            "mind",
            "you",
            "Would",
          ],
          answer: [
            "Would",
            "you",
            "mind",
            "turning",
            "the",
            "television",
            "down?",
          ],
        },
      ],
    },
  ],
} satisfies TryItData;
