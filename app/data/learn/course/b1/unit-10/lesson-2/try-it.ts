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
              text: "Human beings ",
            },
            {
              blank: ["will be living", "Will be living"],
            },
            {
              text: " on another planet.",
            },
          ],
        },
        {
          block: [
            {
              text: "Within 50 years, we ",
            },
            {
              blank: ["will have set up", "Will have set up"],
            },
            {
              text: " a research center on Mars.",
            },
          ],
        },
      ],
    },
    {
      exercise: "transform",
      items: [
        {
          sentence: "By 2050, a company will build a resort on the moon.",
          cue: "Rewrite with the future perfect.",
          answer: "By 2050, a company will have built a resort on the moon.",
          explanation:
            "The future perfect describes an action completed by a future date.",
        },
      ],
    },
    {
      exercise: "unscramble",
      items: [
        {
          words: ["planet.", "another", "on", "living", "be", "will", "We"],
          answer: ["We", "will", "be", "living", "on", "another", "planet."],
        },
        {
          words: [
            "completely.",
            "disappear",
            "will",
            "offices",
            "traditional",
            "that",
            "doubt",
            "I",
          ],
          answer: [
            "I",
            "doubt",
            "that",
            "traditional",
            "offices",
            "will",
            "disappear",
            "completely.",
          ],
        },
      ],
    },
  ],
} satisfies TryItData;
