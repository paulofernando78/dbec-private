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
              text: "Is there a laundromat near here? — Yes, ",
            },
            {
              blank: ["there is", "There is"],
            },
            {
              text: ".",
            },
          ],
        },
        {
          block: [
            {
              text: "Are there ",
            },
            {
              blank: ["any grocery stores", "Any grocery stores"],
            },
            {
              text: " around here?",
            },
          ],
        },
      ],
    },
    {
      exercise: "transform",
      items: [
        {
          sentence: "There is a laundromat across from the shopping center.",
          cue: "Rewrite with one instead of a laundromat.",
          answer: [
            "There is one across from the shopping center.",
            "There’s one across from the shopping center.",
          ],
          explanation: "One replaces a singular noun that is already clear.",
        },
      ],
    },
    {
      exercise: "unscramble",
      items: [
        {
          words: ["library.", "the", "to", "next", "is", "drugstore", "The"],
          answer: ["The", "drugstore", "is", "next", "to", "the", "library."],
        },
        {
          words: ["here?", "near", "bank", "a", "there", "Is"],
          answer: ["Is", "there", "a", "bank", "near", "here?"],
        },
      ],
    },
  ],
} satisfies TryItData;
