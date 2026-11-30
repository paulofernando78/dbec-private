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
              text: "A ",
            },
            {
              blank: ["seasoned performer", "Seasoned performer"],
            },
            {
              text: " ",
            },
            {
              blank: ["will treat", "Will treat"],
            },
            {
              text: " a flat show as information rather than a verdict.",
            },
          ],
        },
        {
          block: [
            {
              text: "At twenty-two I ",
            },
            {
              blank: ["would rehearse", "Would rehearse"],
            },
            {
              text: " for hours and still assume I wasn’t ready.",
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
            "A seasoned performer treats a disappointing show as feedback rather than a verdict.",
          cue: "Rewrite with would for a typical habit.",
          answer:
            "A seasoned performer would treat a disappointing show as feedback rather than a verdict.",
          explanation:
            "Would describes a typical past habit or characteristic behaviour.",
        },
      ],
    },
    {
      exercise: "unscramble",
      items: [
        {
          words: [
            "information.",
            "as",
            "it",
            "treat",
            "will",
            "performer",
            "seasoned",
            "A",
          ],
          answer: [
            "A",
            "seasoned",
            "performer",
            "will",
            "treat",
            "it",
            "as",
            "information.",
          ],
        },
        {
          words: [
            "thing.",
            "same",
            "the",
            "you",
            "tell",
            "will",
            "they",
            "and",
            "musician",
            "any",
            "Ask",
          ],
          answer: [
            "Ask",
            "any",
            "musician",
            "and",
            "they",
            "will",
            "tell",
            "you",
            "the",
            "same",
            "thing.",
          ],
        },
      ],
    },
  ],
} satisfies TryItData;
