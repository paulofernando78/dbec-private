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
              text: "The first video game console was released ",
            },
            {
              blank: ["over 40 years ago", "Over 40 years ago"],
            },
            {
              text: ".",
            },
          ],
        },
        {
          block: [
            {
              text: "The Beatles were together ",
            },
            {
              blank: ["for 10 years", "For 10 years"],
            },
            {
              text: ", from 1960 to 1970.",
            },
          ],
        },
      ],
    },
    {
      exercise: "transform",
      items: [
        {
          sentence: "Washington, D.C., became the capital in 1800.",
          cue: "Rewrite with since and the present perfect.",
          answer: "Washington, D.C., has been the capital since 1800.",
          explanation:
            "Since marks the starting point of a situation that continues to now.",
        },
      ],
    },
    {
      exercise: "unscramble",
      items: [
        {
          words: [
            "rapidly.",
            "expanded",
            "technology",
            "to",
            "access",
            "decade,",
            "following",
            "the",
            "Over",
          ],
          answer: [
            "Over",
            "the",
            "following",
            "decade,",
            "access",
            "to",
            "technology",
            "expanded",
            "rapidly.",
          ],
        },
        {
          words: [
            "people.",
            "of",
            "millions",
            "influenced",
            "has",
            "policy",
            "the",
            "then,",
            "Since",
          ],
          answer: [
            "Since",
            "then,",
            "the",
            "policy",
            "has",
            "influenced",
            "millions",
            "of",
            "people.",
          ],
        },
      ],
    },
  ],
} satisfies TryItData;
