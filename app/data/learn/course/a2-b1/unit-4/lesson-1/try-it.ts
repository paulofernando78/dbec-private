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
            { text: "Have you ever " },
            { blank: ["visited", "Visited"] },
            { text: " a volcano? — Yes, I " },
            { blank: ["have", "Have"] },
            { text: ". I climbed one in Costa Rica three years ago." },
          ],
        },
        {
          block: [
            { text: "Did you " },
            { blank: ["enjoy", "Enjoy"] },
            { text: " the trip? — Yes, I " },
            { blank: ["did", "Did"] },
            { text: ". The views were incredible." },
          ],
        },
      ],
    },
    {
      exercise: "transform",
      items: [
        {
          sentence: "I have visited a volcano in Costa Rica.",
          cue: "Rewrite with the simple past and a definite time.",
          answer: "I visited a volcano in Costa Rica three years ago.",
          explanation: "Use the simple past with a definite past time.",
        },
      ],
    },
    {
      exercise: "unscramble",
      items: [
        {
          words: ["class?", "cooking", "a", "taken", "ever", "you", "Have"],
          answer: ["Have", "you", "ever", "taken", "a", "cooking", "class?"],
        },
        {
          words: [
            "time.",
            "first",
            "the",
            "for",
            "curry",
            "green",
            "made",
            "and",
            "it",
            "enjoyed",
            "I",
          ],
          answer: [
            "I",
            "enjoyed",
            "it",
            "and",
            "made",
            "green",
            "curry",
            "for",
            "the",
            "first",
            "time.",
          ],
        },
      ],
    },
  ],
} satisfies TryItData;
