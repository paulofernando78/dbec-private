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
            { text: "I " },
            { blank: ["plan to study", "Plan to study"] },
            { text: " engineering." },
          ],
        },
        {
          block: [
            { text: "I " },
            { blank: ["hope to get", "Hope to get"] },
            { text: " a new job." },
          ],
        },
      ],
    },
    {
      exercise: "transform",
      items: [
        {
          sentence: "I want to work abroad.",
          cue: "Rewrite with I’d like to.",
          answer: "I’d like to work abroad.",
          explanation:
            "Use would like + to + base verb for a polite or enthusiastic wish.",
        },
      ],
    },
    {
      exercise: "unscramble",
      items: [
        {
          words: ["dance.", "to", "learn", "to", "want", "I"],
          answer: ["I", "want", "to", "learn", "to", "dance."],
        },
        {
          words: ["lessons.", "guitar", "take", "to", "plan", "I"],
          answer: ["I", "plan", "to", "take", "guitar", "lessons."],
        },
      ],
    },
  ],
} satisfies TryItData;
