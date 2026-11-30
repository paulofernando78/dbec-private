import type { TryItData } from "../../../lesson-step-types";

export const tryIt = {
  type: "try-it",
  slug: "try-it",
  label: "Try it",
  instruction:
    "Complete the gaps, rewrite the cue sentence, then rebuild two full sentences without support.",
  tasks: [
    {
      exercise: "gap-fill",
      blocks: [
        {
          block: [
            { text: "I sometimes lie awake at night, " },
            { blank: ["even if I’m really tired", "Even if I’m really tired"] },
            { text: "." },
          ],
        },
        {
          block: [
            { text: "I can function well " },
            {
              blank: [
                "as long as I maintain a regular routine",
                "As long as I maintain a regular routine",
              ],
            },
            { text: "." },
          ],
        },
      ],
    },
    {
      exercise: "transform",
      items: [
        {
          sentence: "If I don’t get enough sleep, I feel drowsy all day.",
          cue: "Rewrite with unless.",
          answer: "Unless I get enough sleep, I feel drowsy all day.",
          explanation:
            "Unless means if not and introduces the condition that avoids the result.",
        },
      ],
    },
    {
      exercise: "unscramble",
      items: [
        {
          words: [
            "continue.",
            "may",
            "problem",
            "the",
            "routine,",
            "bedtime",
            "proper",
            "a",
            "create",
            "you",
            "Unless",
          ],
          answer: [
            "Unless",
            "you",
            "create",
            "a",
            "proper",
            "bedtime",
            "routine,",
            "the",
            "problem",
            "may",
            "continue.",
          ],
        },
        {
          words: [
            "routine.",
            "regular",
            "a",
            "maintain",
            "I",
            "as",
            "long",
            "as",
            "well",
            "function",
            "can",
            "I",
          ],
          answer: [
            "I",
            "can",
            "function",
            "well",
            "as",
            "long",
            "as",
            "I",
            "maintain",
            "a",
            "regular",
            "routine.",
          ],
        },
      ],
    },
  ],
} satisfies TryItData;
