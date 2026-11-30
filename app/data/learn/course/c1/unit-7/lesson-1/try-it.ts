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
              text: "The routines ",
            },
            {
              blank: ["that", "That"],
            },
            {
              text: " we once associated with stability are precisely ",
            },
            {
              blank: ["what", "What"],
            },
            {
              text: " younger generations are questioning.",
            },
          ],
        },
        {
          block: [
            {
              text: "A lifestyle ",
            },
            {
              blank: ["that looks liberating", "That looks liberating"],
            },
            {
              text: " from the outside may still involve considerable ",
            },
            {
              blank: ["economic insecurity", "Economic insecurity"],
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
            "The routines that we once associated with stability are being questioned.",
          cue: "Omit the relative pronoun.",
          answer:
            "The routines we once associated with stability are being questioned.",
          explanation:
            "The relative pronoun can be omitted when it is the object of the clause.",
        },
      ],
    },
    {
      exercise: "unscramble",
      items: [
        {
          words: ["settled.", "she", "where", "village", "the", "is", "This"],
          answer: ["This", "is", "the", "village", "where", "she", "settled."],
        },
        {
          words: [
            "experience.",
            "communities",
            "rural",
            "ones",
            "the",
            "from",
            "differ",
            "professionals",
            "urban",
            "affecting",
            "changes",
            "The",
          ],
          answer: [
            "The",
            "changes",
            "affecting",
            "urban",
            "professionals",
            "differ",
            "from",
            "the",
            "ones",
            "rural",
            "communities",
            "experience.",
          ],
        },
      ],
    },
  ],
} satisfies TryItData;
