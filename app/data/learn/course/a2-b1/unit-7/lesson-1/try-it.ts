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
            { text: "I use my smartwatch " },
            { blank: ["to track", "To track"] },
            { text: " workouts. A smartwatch is useful " },
            { blank: ["for tracking", "For tracking"] },
            { text: " workouts." },
          ],
        },
        {
          block: [
            { text: "I use my tablet " },
            { blank: ["to read", "To read"] },
            { text: " digital magazines. A tablet is great " },
            { blank: ["for reading", "For reading"] },
            { text: " digital magazines." },
          ],
        },
      ],
    },
    {
      exercise: "transform",
      items: [
        {
          sentence: "I use this wireless speaker to listen to podcasts.",
          cue: "Rewrite with for and a gerund.",
          answer: "I use this wireless speaker for listening to podcasts.",
          explanation: "For is followed by a gerund to describe purpose.",
        },
      ],
    },
    {
      exercise: "unscramble",
      items: [
        {
          words: ["expenses.", "my", "track", "to", "it", "use", "I"],
          answer: ["I", "use", "it", "to", "track", "my", "expenses."],
        },
        {
          words: ["plans.", "travel", "organizing", "for", "useful", "It’s"],
          answer: ["It’s", "useful", "for", "organizing", "travel", "plans."],
        },
      ],
    },
  ],
} satisfies TryItData;
