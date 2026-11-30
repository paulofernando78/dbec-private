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
            { blank: ["First", "first"] },
            { text: ", wash and chop the vegetables. " },
            { blank: ["Then", "then"] },
            { text: ", place them on a baking tray." },
          ],
        },
        {
          block: [
            { blank: ["Next", "next"] },
            { text: ", drizzle them with olive oil and add some seasoning. " },
            { blank: ["After that", "after that"] },
            { text: ", roast the vegetables for twenty-five minutes." },
          ],
        },
      ],
    },
    {
      exercise: "transform",
      items: [
        {
          sentence: "Drizzle them with olive oil and add some seasoning.",
          cue: "Rewrite with Next.",
          answer: "Next, drizzle them with olive oil and add some seasoning.",
          explanation: "Next introduces the following step in a sequence.",
        },
      ],
    },
    {
      exercise: "unscramble",
      items: [
        {
          words: ["rice.", "with", "them", "serve", "Finally,"],
          answer: ["Finally,", "serve", "them", "with", "rice."],
        },
        {
          words: [
            "minutes.",
            "twenty-five",
            "for",
            "vegetables",
            "the",
            "roast",
            "that,",
            "After",
          ],
          answer: [
            "After",
            "that,",
            "roast",
            "the",
            "vegetables",
            "for",
            "twenty-five",
            "minutes.",
          ],
        },
      ],
    },
  ],
} satisfies TryItData;
