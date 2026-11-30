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
            { text: "It’s important to " },
            { blank: ["get some rest", "Get some rest"] },
            { text: "." },
          ],
        },
        {
          block: [
            { text: "It’s a good idea to " },
            { blank: ["take vitamin C", "Take vitamin C"] },
            { text: "." },
          ],
        },
      ],
    },
    {
      exercise: "transform",
      items: [
        {
          sentence: "Rest for two days.",
          cue: "Rewrite with should.",
          answer: "You should rest for two days.",
          explanation:
            "Use should + base verb to give strong advice about a health problem.",
        },
      ],
    },
    {
      exercise: "unscramble",
      items: [
        {
          words: ["headache.", "bad", "a", "have", "I"],
          answer: ["I", "have", "a", "bad", "headache."],
        },
        {
          words: ["flu.", "the", "has", "brother", "My"],
          answer: ["My", "brother", "has", "the", "flu."],
        },
      ],
    },
  ],
} satisfies TryItData;
