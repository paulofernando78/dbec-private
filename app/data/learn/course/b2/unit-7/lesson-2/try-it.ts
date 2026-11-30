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
              text: "Phones help us stay connected, ",
            },
            {
              blank: ["don’t they", "Don’t they"],
            },
            {
              text: "?",
            },
          ],
        },
        {
          block: [
            {
              blank: ["Isn’t it strange", "isn’t it strange"],
            },
            {
              text: " how often people check their phones?",
            },
          ],
        },
      ],
    },
    {
      exercise: "correct",
      items: [
        {
          sentence: "Phones don’t help us stay connected, don’t they?",
          answer: "Phones don’t help us stay connected, do they?",
          explanation:
            "A negative statement takes an affirmative tag question.",
        },
      ],
    },
    {
      exercise: "unscramble",
      items: [
        {
          words: [
            "responsibility?",
            "more",
            "take",
            "should",
            "platforms",
            "think",
            "you",
            "Don’t",
          ],
          answer: [
            "Don’t",
            "you",
            "think",
            "platforms",
            "should",
            "take",
            "more",
            "responsibility?",
          ],
        },
        {
          words: [
            "platforms.",
            "social",
            "through",
            "quickly",
            "spreads",
            "misinformation",
            "Furthermore,",
          ],
          answer: [
            "Furthermore,",
            "misinformation",
            "spreads",
            "quickly",
            "through",
            "social",
            "platforms.",
          ],
        },
      ],
    },
  ],
} satisfies TryItData;
