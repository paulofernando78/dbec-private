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
            { text: "What does your new teacher " },
            { blank: ["look like", "Look like"] },
            { text: "?" },
          ],
        },
        {
          block: [
            { text: "She " },
            { blank: ["wears glasses", "Wears glasses"] },
            { text: " and has curly hair." },
          ],
        },
      ],
    },
    {
      exercise: "transform",
      items: [
        {
          sentence: "He wears contact lenses.",
          cue: "Rewrite as a Yes/No question with Does.",
          answer: "Does he wear contact lenses?",
          explanation:
            "Use Does with he, she, and it, and keep the main verb in the base form.",
        },
      ],
    },
    {
      exercise: "unscramble",
      items: [
        {
          words: ["like?", "look", "she", "does", "What"],
          answer: ["What", "does", "she", "look", "like?"],
        },
        {
          words: ["thirties.", "her", "in", "She’s"],
          answer: ["She’s", "in", "her", "thirties."],
        },
      ],
    },
  ],
} satisfies TryItData;
