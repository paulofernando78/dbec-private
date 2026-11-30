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
              text: "I hope I ",
            },
            {
              blank: ["will have seen", "Will have seen"],
            },
            {
              text: " more of the world.",
            },
          ],
        },
        {
          block: [
            {
              text: "By the end of the year, I ",
            },
            {
              blank: ["will be working", "Will be working"],
            },
            {
              text: " with a new team.",
            },
          ],
        },
      ],
    },
    {
      exercise: "transform",
      items: [
        {
          sentence:
            "I will complete my certification before this time next year.",
          cue: "Rewrite with the future perfect.",
          answer:
            "By this time next year, I will have completed my certification.",
          explanation:
            "The future perfect describes an action completed before a future point.",
        },
      ],
    },
    {
      exercise: "unscramble",
      items: [
        {
          words: [
            "summer.",
            "this",
            "positions",
            "international",
            "for",
            "apply",
            "to",
            "going",
            "I’m",
          ],
          answer: [
            "I’m",
            "going",
            "to",
            "apply",
            "for",
            "international",
            "positions",
            "this",
            "summer.",
          ],
        },
        {
          words: [
            "company.",
            "own",
            "my",
            "established",
            "have",
            "to",
            "hope",
            "I",
            "years,",
            "five",
            "In",
          ],
          answer: [
            "In",
            "five",
            "years,",
            "I",
            "hope",
            "to",
            "have",
            "established",
            "my",
            "own",
            "company.",
          ],
        },
      ],
    },
  ],
} satisfies TryItData;
