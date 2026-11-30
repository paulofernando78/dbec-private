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
      showWordBank: true,
      blocks: [
        {
          block: [
            { text: "You " },
            { blank: ["should visit", "Should visit"] },
            { text: " the art museum." },
          ],
        },
        {
          block: [
            { text: "You " },
            { blank: ["can’t miss", "Can’t miss"] },
            { text: " the old market." },
          ],
        },
      ],
    },
    {
      exercise: "transform",
      items: [
        {
          sentence: "It is a good idea to take the bus from downtown.",
          cue: "Rewrite with should.",
          answer: "You should take the bus from downtown.",
          explanation:
            "Use should + base verb to recommend the most appropriate option.",
        },
      ],
    },
    {
      exercise: "unscramble",
      items: [
        {
          words: ["downtown.", "from", "bus", "the", "take", "can", "You"],
          answer: ["You", "can", "take", "the", "bus", "from", "downtown."],
        },
        {
          words: ["late.", "too", "go", "shouldn’t", "You"],
          answer: ["You", "shouldn’t", "go", "too", "late."],
        },
      ],
    },
  ],
} satisfies TryItData;
