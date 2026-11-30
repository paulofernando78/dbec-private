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
              text: "The Firefly is famous ",
            },
            {
              blank: ["for", "For"],
            },
            {
              text: " its fantastic music, while the Dizzy Lizard is popular ",
            },
            {
              blank: ["because of", "Because of"],
            },
            {
              text: " the trendy people.",
            },
          ],
        },
        {
          block: [
            {
              blank: ["Since", "since"],
            },
            {
              text: " it is always so packed, there is a long wait outside the club.",
            },
          ],
        },
      ],
    },
    {
      exercise: "correct",
      items: [
        {
          sentence: "The Firefly is famous because its fantastic music.",
          answer: "The Firefly is famous for its fantastic music.",
          explanation:
            "For introduces a noun phrase, while because needs a complete clause.",
        },
      ],
    },
    {
      exercise: "unscramble",
      items: [
        {
          words: [
            "seen.",
            "be",
            "to",
            "just",
            "is",
            "there",
            "go",
            "people",
            "that",
            "reason",
            "The",
          ],
          answer: [
            "The",
            "reason",
            "that",
            "people",
            "go",
            "there",
            "is",
            "just",
            "to",
            "be",
            "seen.",
          ],
        },
        {
          words: [
            "into.",
            "get",
            "to",
            "difficult",
            "is",
            "Lizard",
            "Dizzy",
            "the",
            "crowds,",
            "the",
            "to",
            "Due",
          ],
          answer: [
            "Due",
            "to",
            "the",
            "crowds,",
            "the",
            "Dizzy",
            "Lizard",
            "is",
            "difficult",
            "to",
            "get",
            "into.",
          ],
        },
      ],
    },
  ],
} satisfies TryItData;
