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
              text: "It’s rude ",
            },
            {
              blank: [
                "to ignore your conversation partner",
                "To ignore your conversation partner",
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
              blank: [
                "Ignoring your conversation partner",
                "ignoring your conversation partner",
              ],
            },
            {
              text: " is rude.",
            },
          ],
        },
      ],
    },
    {
      exercise: "transform",
      items: [
        {
          sentence: "Interrupting people is considered impolite.",
          cue: "Rewrite with it + be + considered + adjective + to + base verb.",
          answer: "It’s considered impolite to interrupt people.",
          explanation:
            "The gerund subject becomes an infinitive phrase after the adjective.",
        },
      ],
    },
    {
      exercise: "unscramble",
      items: [
        {
          words: [
            "though.",
            "awkward,",
            "feel",
            "can",
            "stranger",
            "a",
            "with",
            "conversation",
            "a",
            "Starting",
          ],
          answer: [
            "Starting",
            "a",
            "conversation",
            "with",
            "a",
            "stranger",
            "can",
            "feel",
            "awkward,",
            "though.",
          ],
        },
        {
          words: [
            "partner.",
            "conversation",
            "your",
            "ignore",
            "to",
            "rude",
            "It’s",
          ],
          answer: [
            "It’s",
            "rude",
            "to",
            "ignore",
            "your",
            "conversation",
            "partner.",
          ],
        },
      ],
    },
  ],
} satisfies TryItData;
