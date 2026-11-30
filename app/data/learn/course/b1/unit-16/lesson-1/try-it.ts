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
              blank: [
                "Becoming more adaptable and self-sufficient",
                "becoming more adaptable and self-sufficient",
              ],
            },
            {
              text: " helped me succeed.",
            },
          ],
        },
        {
          block: [
            {
              text: "I ",
            },
            {
              blank: ["was able to finish", "Was able to finish"],
            },
            {
              text: " the marathon last year.",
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
            "I completed my degree while I was working full time. It is my proudest accomplishment.",
          cue: "Combine the ideas with a gerund phrase as the subject.",
          answer:
            "Completing my degree while working full time is my proudest accomplishment.",
          explanation: "A gerund phrase can act as the subject of a sentence.",
        },
      ],
    },
    {
      exercise: "unscramble",
      items: [
        {
          words: [
            "life.",
            "professional",
            "my",
            "changed",
            "has",
            "public",
            "in",
            "speak",
            "to",
            "Learning",
          ],
          answer: [
            "Learning",
            "to",
            "speak",
            "in",
            "public",
            "has",
            "changed",
            "my",
            "professional",
            "life.",
          ],
        },
        {
          words: [
            "music.",
            "my",
            "with",
            "living",
            "a",
            "make",
            "to",
            "managed",
            "have",
            "I",
          ],
          answer: [
            "I",
            "have",
            "managed",
            "to",
            "make",
            "a",
            "living",
            "with",
            "my",
            "music.",
          ],
        },
      ],
    },
  ],
} satisfies TryItData;
