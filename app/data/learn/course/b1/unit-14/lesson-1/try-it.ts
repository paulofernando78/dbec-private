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
              text: "First, a screenplay ",
            },
            {
              blank: ["is chosen", "Is chosen"],
            },
            {
              text: " and many drawings ",
            },
            {
              blank: ["are presented", "Are presented"],
            },
            {
              text: ".",
            },
          ],
        },
        {
          block: [
            {
              text: "The drawings ",
            },
            {
              blank: ["might be changed", "Might be changed"],
            },
            {
              text: " ten times before the scenes are filmed.",
            },
          ],
        },
      ],
    },
    {
      exercise: "transform",
      items: [
        {
          sentence: "Specialized machines heat and shape the parts.",
          cue: "Rewrite in the passive.",
          answer: "The parts are heated and shaped by specialized machines.",
          explanation:
            "In the passive, the object becomes the subject and the verb becomes be + past participle.",
        },
      ],
    },
    {
      exercise: "unscramble",
      items: [
        {
          words: [
            "tested.",
            "is",
            "product",
            "the",
            "assembled,",
            "are",
            "parts",
            "the",
            "After",
          ],
          answer: [
            "After",
            "the",
            "parts",
            "are",
            "assembled,",
            "the",
            "product",
            "is",
            "tested.",
          ],
        },
        {
          words: [
            "retailers.",
            "to",
            "shipped",
            "and",
            "packaged",
            "is",
            "item",
            "each",
            "Finally,",
          ],
          answer: [
            "Finally,",
            "each",
            "item",
            "is",
            "packaged",
            "and",
            "shipped",
            "to",
            "retailers.",
          ],
        },
      ],
    },
  ],
} satisfies TryItData;
