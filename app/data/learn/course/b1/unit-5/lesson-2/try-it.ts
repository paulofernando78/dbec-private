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
              text: "When you visit someone, you ",
            },
            {
              blank: ["aren’t supposed to", "Aren’t supposed to"],
            },
            {
              text: " arrive early.",
            },
          ],
        },
        {
          block: [
            {
              text: "If you want to bring others, you ",
            },
            {
              blank: ["are expected to", "Are expected to"],
            },
            {
              text: " ask if it’s OK first.",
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
            "When you visit someone, bring a small gift. This is the custom.",
          cue: "Rewrite with it’s the custom to.",
          answer:
            "When you visit someone, it’s the custom to bring a small gift.",
          explanation:
            "It’s the custom to + base verb describes expected behavior.",
        },
      ],
    },
    {
      exercise: "unscramble",
      items: [
        {
          words: [
            "quickly.",
            "more",
            "adapt",
            "you’ll",
            "mind,",
            "open",
            "an",
            "keep",
            "you",
            "If",
          ],
          answer: [
            "If",
            "you",
            "keep",
            "an",
            "open",
            "mind,",
            "you’ll",
            "adapt",
            "more",
            "quickly.",
          ],
        },
        {
          words: [
            "around.",
            "come",
            "occasions",
            "special",
            "when",
            "homesick",
            "feel",
            "might",
            "You",
          ],
          answer: [
            "You",
            "might",
            "feel",
            "homesick",
            "when",
            "special",
            "occasions",
            "come",
            "around.",
          ],
        },
      ],
    },
  ],
} satisfies TryItData;
