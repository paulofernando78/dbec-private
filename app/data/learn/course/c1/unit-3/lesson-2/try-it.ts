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
                "Having outsourced routine decisions to algorithms",
                "having outsourced routine decisions to algorithms",
              ],
            },
            {
              text: ", we may gradually ",
            },
            {
              blank: ["lose confidence in", "Lose confidence in"],
            },
            {
              text: " our own judgment.",
            },
          ],
        },
        {
          block: [
            {
              text: "I approach new technology with ",
            },
            {
              blank: ["guarded optimism", "Guarded optimism"],
            },
            {
              text: " rather than either enthusiasm or ",
            },
            {
              blank: ["outright suspicion", "Outright suspicion"],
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
          sentence:
            "We outsource routine decisions to algorithms, and we may lose confidence.",
          cue: "Rewrite with a perfect -ing clause.",
          answer:
            "Having outsourced routine decisions to algorithms, we may lose confidence.",
          explanation:
            "Having + past participle shows an action completed before the main clause.",
        },
      ],
    },
    {
      exercise: "unscramble",
      items: [
        {
          words: [
            "background.",
            "the",
            "into",
            "recedes",
            "it",
            "when",
            "useful",
            "is",
            "Technology",
          ],
          answer: [
            "Technology",
            "is",
            "useful",
            "when",
            "it",
            "recedes",
            "into",
            "the",
            "background.",
          ],
        },
        {
          words: [
            "less.",
            "far",
            "judgment",
            "own",
            "our",
            "trust",
            "we",
            "decisions,",
            "routine",
            "outsourced",
            "Having",
          ],
          answer: [
            "Having",
            "outsourced",
            "routine",
            "decisions,",
            "we",
            "trust",
            "our",
            "own",
            "judgment",
            "far",
            "less.",
          ],
        },
      ],
    },
  ],
} satisfies TryItData;
