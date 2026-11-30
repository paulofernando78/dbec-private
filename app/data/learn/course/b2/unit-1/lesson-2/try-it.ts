import type { TryItData } from "../../../lesson-step-types";

export const tryIt = {
  type: "try-it",
  slug: "try-it",
  label: "Try it",
  instruction:
    "Complete the gaps, correct the sentence, then rebuild two full sentences without support.",
  tasks: [
    {
      exercise: "gap-fill",
      blocks: [
        {
          block: [
            {
              text: "I grew up in a ",
            },
            {
              blank: ["nuclear family", "Nuclear family"],
            },
            {
              text: ".",
            },
          ],
        },
        {
          block: [
            {
              text: "My ",
            },
            {
              blank: ["great-aunt", "Great-aunt"],
            },
            {
              text: " lived with us, and my ",
            },
            {
              blank: ["sister-in-law", "Sister-in-law"],
            },
            {
              text: " visited often.",
            },
          ],
        },
      ],
    },
    {
      exercise: "correct",
      items: [
        {
          sentence:
            "The big advantage of have Grandma at home is that she can babysit more often.",
          answer:
            "The big advantage of having Grandma at home is that she can babysit more often.",
          explanation: "After the preposition of, use the gerund having.",
        },
      ],
    },
    {
      exercise: "unscramble",
      items: [
        {
          words: [
            "help.",
            "to",
            "available",
            "always",
            "was",
            "someone",
            "that",
            "was",
            "advantage",
            "big",
            "The",
          ],
          answer: [
            "The",
            "big",
            "advantage",
            "was",
            "that",
            "someone",
            "was",
            "always",
            "available",
            "to",
            "help.",
          ],
        },
        {
          words: [
            "together.",
            "time",
            "much",
            "spend",
            "don’t",
            "we",
            "that",
            "is",
            "family",
            "two-income",
            "a",
            "in",
            "being",
            "with",
            "trouble",
            "only",
            "The",
          ],
          answer: [
            "The",
            "only",
            "trouble",
            "with",
            "being",
            "in",
            "a",
            "two-income",
            "family",
            "is",
            "that",
            "we",
            "don’t",
            "spend",
            "much",
            "time",
            "together.",
          ],
        },
      ],
    },
  ],
} satisfies TryItData;
