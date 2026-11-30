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
              text: "Before I graduated from high school, I ",
            },
            {
              blank: ["had never worked", "Had never worked"],
            },
            {
              text: ".",
            },
          ],
        },
        {
          block: [
            {
              text: "By the time I went to college, I ",
            },
            {
              blank: ["had already lived", "Had already lived"],
            },
            {
              text: " away from home.",
            },
          ],
        },
      ],
    },
    {
      exercise: "transform",
      items: [
        {
          sentence: "I started my own business. I have learned to take risks.",
          cue: "Combine the ideas with since and the present perfect.",
          answer:
            "Since I started my own business, I’ve learned to take risks.",
          explanation:
            "Since introduces the starting point, and the present perfect shows the learning continues to now.",
        },
      ],
    },
    {
      exercise: "unscramble",
      items: [
        {
          words: [
            "fisherman.",
            "a",
            "as",
            "work",
            "to",
            "Alaska",
            "to",
            "went",
            "I",
            "graduated,",
            "I",
            "After",
          ],
          answer: [
            "After",
            "I",
            "graduated,",
            "I",
            "went",
            "to",
            "Alaska",
            "to",
            "work",
            "as",
            "a",
            "fisherman.",
          ],
        },
        {
          words: [
            "home.",
            "from",
            "away",
            "been",
            "never",
            "had",
            "I",
            "Alaska,",
            "to",
            "moved",
            "I",
            "Until",
          ],
          answer: [
            "Until",
            "I",
            "moved",
            "to",
            "Alaska,",
            "I",
            "had",
            "never",
            "been",
            "away",
            "from",
            "home.",
          ],
        },
      ],
    },
  ],
} satisfies TryItData;
