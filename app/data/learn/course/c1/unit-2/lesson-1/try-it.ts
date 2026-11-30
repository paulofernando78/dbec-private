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
              text: "I ",
            },
            {
              blank: ["tend to invest in", "Tend to invest in"],
            },
            {
              text: " ",
            },
            {
              blank: ["understated", "Understated"],
            },
            {
              text: " pieces rather than ",
            },
            {
              blank: ["follow", "Follow"],
            },
            {
              text: " whatever happens to be fashionable.",
            },
          ],
        },
        {
          block: [
            {
              text: "People who ",
            },
            {
              blank: ["claim to disregard", "Claim to disregard"],
            },
            {
              text: " fashion entirely are still ",
            },
            {
              blank: ["making a statement", "Making a statement"],
            },
            {
              text: " about identity.",
            },
          ],
        },
      ],
    },
    {
      exercise: "correct",
      items: [
        {
          sentence: "I would rather to stay home than to go out.",
          answer: "I would rather stay home than go out.",
          explanation: "Would rather is followed by the bare infinitive.",
        },
      ],
    },
    {
      exercise: "unscramble",
      items: [
        {
          words: [
            "statement.",
            "a",
            "make",
            "still",
            "fashion",
            "disregard",
            "who",
            "People",
          ],
          answer: [
            "People",
            "who",
            "disregard",
            "fashion",
            "still",
            "make",
            "a",
            "statement.",
          ],
        },
        {
          words: [
            "judgment.",
            "for",
            "substitute",
            "a",
            "become",
            "don’t",
            "they",
            "provided",
            "stimulating,",
            "are",
            "Trends",
          ],
          answer: [
            "Trends",
            "are",
            "stimulating,",
            "provided",
            "they",
            "don’t",
            "become",
            "a",
            "substitute",
            "for",
            "judgment.",
          ],
        },
      ],
    },
  ],
} satisfies TryItData;
