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
              text: "She’s a filmmaker ",
            },
            {
              blank: [
                "who writes her own scripts",
                "Who writes her own scripts",
              ],
            },
            {
              text: ".",
            },
          ],
        },
        {
          block: [
            {
              text: "It’s a documentary ",
            },
            {
              blank: [
                "which follows young musicians",
                "Which follows young musicians",
              ],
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
          sentence: "It’s a thriller. It won the audience award.",
          cue: "Combine the sentences with that.",
          answer: "It’s a thriller that won the audience award.",
          explanation:
            "Use that to introduce a defining relative clause about a thing.",
        },
      ],
    },
    {
      exercise: "unscramble",
      items: [
        {
          words: [
            "stunts.",
            "own",
            "his",
            "performs",
            "that",
            "actor",
            "an",
            "He’s",
          ],
          answer: [
            "He’s",
            "an",
            "actor",
            "that",
            "performs",
            "his",
            "own",
            "stunts.",
          ],
        },
        {
          words: [
            "musicians.",
            "young",
            "follows",
            "which",
            "film",
            "a",
            "It’s",
          ],
          answer: [
            "It’s",
            "a",
            "film",
            "which",
            "follows",
            "young",
            "musicians.",
          ],
        },
      ],
    },
  ],
} satisfies TryItData;
