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
            { text: "Where is the nearest ATM? — Could you tell me " },
            { blank: ["where the nearest ATM is", "Where the nearest ATM is"] },
            { text: "?" },
          ],
        },
        {
          block: [
            { text: "How often do the buses run? — Can you tell me " },
            {
              blank: ["how often the buses run", "How often the buses run"],
            },
            { text: "?" },
          ],
        },
      ],
    },
    {
      exercise: "transform",
      items: [
        {
          sentence: "Where is the city hall?",
          cue: "Rewrite as an indirect question with Could you tell me.",
          answer: "Could you tell me where the city hall is?",
          explanation:
            "Use statement word order after the introductory phrase.",
        },
      ],
    },
    {
      exercise: "unscramble",
      items: [
        {
          words: [
            "opens?",
            "bookstore",
            "the",
            "time",
            "what",
            "know",
            "you",
            "Do",
          ],
          answer: [
            "Do",
            "you",
            "know",
            "what",
            "time",
            "the",
            "bookstore",
            "opens?",
          ],
        },
        {
          words: [
            "bus?",
            "the",
            "catch",
            "can",
            "I",
            "where",
            "know",
            "you",
            "Do",
          ],
          answer: [
            "Do",
            "you",
            "know",
            "where",
            "I",
            "can",
            "catch",
            "the",
            "bus?",
          ],
        },
      ],
    },
  ],
} satisfies TryItData;
