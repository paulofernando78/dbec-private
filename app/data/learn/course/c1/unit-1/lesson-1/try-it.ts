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
              text: "A true friend is someone you can ",
            },
            {
              blank: ["fall back on", "Fall back on"],
            },
            {
              text: " without ",
            },
            {
              blank: [
                "taking their support for granted",
                "Taking their support for granted",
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
              text: "I ",
            },
            {
              blank: ["tend to gravitate toward", "Tend to gravitate toward"],
            },
            {
              text: " people who are ",
            },
            {
              blank: ["perceptive", "Perceptive"],
            },
            {
              text: " without being ",
            },
            {
              blank: ["judgmental", "Judgmental"],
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
          sentence: "I can rely on her when things go wrong.",
          cue: "Rewrite with count on.",
          answer: "I can count on her when things go wrong.",
          explanation: "Count on means rely on.",
        },
      ],
    },
    {
      exercise: "unscramble",
      items: [
        {
          words: ["eye.", "to", "eye", "see", "always", "don’t", "We"],
          answer: ["We", "don’t", "always", "see", "eye", "to", "eye."],
        },
        {
          words: [
            "counts.",
            "it",
            "when",
            "frankly",
            "speak",
            "will",
            "friend",
            "true",
            "A",
          ],
          answer: [
            "A",
            "true",
            "friend",
            "will",
            "speak",
            "frankly",
            "when",
            "it",
            "counts.",
          ],
        },
      ],
    },
  ],
} satisfies TryItData;
