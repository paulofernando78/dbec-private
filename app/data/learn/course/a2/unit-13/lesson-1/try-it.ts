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
            { text: "I love spicy food. — " },
            { blank: ["So do I", "so do I"] },
            { text: "." },
          ],
        },
        {
          block: [
            { text: "I don’t eat meat. — " },
            { blank: ["Neither do I", "neither do I"] },
            { text: "." },
          ],
        },
      ],
    },
    {
      exercise: "transform",
      items: [
        {
          sentence: "I can eat really spicy food.",
          cue: "Agree with So … and the modal can.",
          answer: "So can I.",
          explanation:
            "Match the modal in the response to the modal in the statement.",
        },
      ],
    },
    {
      exercise: "unscramble",
      items: [
        {
          words: ["food.", "Italian", "about", "crazy", "I’m"],
          answer: ["I’m", "crazy", "about", "Italian", "food."],
        },
        {
          words: ["I.", "am", "Neither"],
          answer: ["Neither", "am", "I."],
        },
      ],
    },
  ],
} satisfies TryItData;
