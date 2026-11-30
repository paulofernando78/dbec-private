import type { TryItData } from "../../../lesson-step-types";

export const tryIt = {
  type: "try-it",
  slug: "try-it",
  label: "Try it",
  instruction:
    "Complete the gaps, rewrite the cue sentence, then build two sentences.",
  tasks: [
    {
      exercise: "gap-fill",
      blocks: [
        {
          block: [
            { text: "When guests arrive, they " },
            { blank: ["take off", "Take off"] },
            { text: " their shoes. After everyone sits down, the host " },
            { blank: ["serves tea", "Serves tea"] },
            { text: "." },
          ],
        },
        {
          block: [
            { text: "Before the meal begins, the family " },
            { blank: ["expresses gratitude", "Expresses gratitude"] },
            { text: ". Guests usually stay " },
            { blank: ["until", "Until"] },
            { text: " the host serves dessert." },
          ],
        },
      ],
    },
    {
      exercise: "transform",
      items: [
        {
          sentence: "The host serves tea. Everyone sits down first.",
          cue: "Rewrite with After.",
          answer: "After everyone sits down, the host serves tea.",
          explanation:
            "After introduces the action that happens first in the time clause.",
        },
      ],
    },
    {
      exercise: "unscramble",
      items: [
        {
          words: [
            "shoes.",
            "their",
            "off",
            "take",
            "they",
            "arrive,",
            "guests",
            "When",
          ],
          answer: [
            "When",
            "guests",
            "arrive,",
            "they",
            "take",
            "off",
            "their",
            "shoes.",
          ],
        },
        {
          words: [
            "gratitude.",
            "expresses",
            "family",
            "the",
            "begins,",
            "meal",
            "the",
            "Before",
          ],
          answer: [
            "Before",
            "the",
            "meal",
            "begins,",
            "the",
            "family",
            "expresses",
            "gratitude.",
          ],
        },
      ],
    },
  ],
} satisfies TryItData;
