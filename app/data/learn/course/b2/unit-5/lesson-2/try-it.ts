import type { TryItData } from "../../../lesson-step-types";

export const tryIt = {
  type: "try-it",
  slug: "try-it",
  label: "Try it",
  instruction:
    "Complete the gaps, rewrite the cue sentence, then rebuild two full sentences without support.",
  tasks: [
    {
      exercise: "gap-fill",
      blocks: [
        {
          block: [
            {
              text: "He said that they ",
            },
            {
              blank: ["had gotten", "Had gotten"],
            },
            {
              text: " engaged.",
            },
          ],
        },
        {
          block: [
            {
              text: "He said that he ",
            },
            {
              blank: ["would meet", "Would meet"],
            },
            {
              text: " me at the café.",
            },
          ],
        },
      ],
    },
    {
      exercise: "transform",
      items: [
        {
          sentence: "“What are you saying?” I asked her.",
          cue: "Report the question in the past with I asked her.",
          answer: "I asked her what she was saying.",
          explanation:
            "Reported questions keep statement word order and backshift the verb.",
        },
      ],
    },
    {
      exercise: "unscramble",
      items: [
        {
          words: [
            "departments.",
            "two",
            "reorganize",
            "to",
            "planning",
            "was",
            "company",
            "the",
            "that",
            "said",
            "He",
          ],
          answer: [
            "He",
            "said",
            "that",
            "the",
            "company",
            "was",
            "planning",
            "to",
            "reorganize",
            "two",
            "departments.",
          ],
        },
        {
          words: [
            "made.",
            "been",
            "had",
            "decisions",
            "final",
            "no",
            "that",
            "claimed",
            "He",
          ],
          answer: [
            "He",
            "claimed",
            "that",
            "no",
            "final",
            "decisions",
            "had",
            "been",
            "made.",
          ],
        },
      ],
    },
  ],
} satisfies TryItData;
