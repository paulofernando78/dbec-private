import type { TryItData } from "../../../lesson-step-types";

export const tryIt = {
  type: "try-it",
  slug: "try-it",
  label: "Try it",
  instruction:
    "Complete the gaps, rewrite the cue sentence, then rebuild two full sentences without support.",
  tasks: [
    {
      exercise: "gap-fill",
      blocks: [
        {
          block: [
            {
              text: "A dog ",
            },
            {
              blank: ["has been stealing", "Has been stealing"],
            },
            {
              text: " attention all afternoon.",
            },
          ],
        },
        {
          block: [
            {
              text: "I’ve ",
            },
            {
              blank: ["always loved", "Always loved"],
            },
            {
              text: " animals, and I’ve locked my keys in the car.",
            },
          ],
        },
      ],
    },
    {
      exercise: "transform",
      items: [
        {
          sentence: "I was waiting for nearly an hour when everyone else left.",
          cue: "Rewrite with the past perfect continuous.",
          answer:
            "I had been waiting for nearly an hour when everyone else left.",
          explanation:
            "Use had been + verb-ing for an activity that continued up to a later past event.",
        },
      ],
    },
    {
      exercise: "unscramble",
      items: [
        {
          words: [
            "time.",
            "whole",
            "the",
            "terminal",
            "wrong",
            "the",
            "in",
            "standing",
            "been",
            "I’d",
            "that",
            "is",
            "know",
            "to",
            "have",
            "you",
            "thing",
            "The",
          ],
          answer: [
            "The",
            "thing",
            "you",
            "have",
            "to",
            "know",
            "is",
            "that",
            "I’d",
            "been",
            "standing",
            "in",
            "the",
            "wrong",
            "terminal",
            "the",
            "whole",
            "time.",
          ],
        },
        {
          words: [
            "left.",
            "else",
            "everyone",
            "when",
            "hour",
            "an",
            "nearly",
            "for",
            "suitcase",
            "my",
            "for",
            "waiting",
            "been",
            "I’d",
          ],
          answer: [
            "I’d",
            "been",
            "waiting",
            "for",
            "my",
            "suitcase",
            "for",
            "nearly",
            "an",
            "hour",
            "when",
            "everyone",
            "else",
            "left.",
          ],
        },
      ],
    },
  ],
} satisfies TryItData;
