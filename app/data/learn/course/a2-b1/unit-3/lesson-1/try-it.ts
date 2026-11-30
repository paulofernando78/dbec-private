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
            { text: "This house isn’t " },
            { blank: ["spacious enough", "Spacious enough"] },
            { text: " for six people. The kitchen is " },
            { blank: ["too narrow", "Too narrow"] },
            { text: "." },
          ],
        },
        {
          block: [
            { text: "The neighborhood isn’t " },
            { blank: ["as lively as", "As lively as"] },
            { text: " downtown. The balcony is " },
            { blank: ["just as sunny as", "Just as sunny as"] },
            { text: " the one in our old apartment." },
          ],
        },
      ],
    },
    {
      exercise: "transform",
      items: [
        {
          sentence: "This apartment is too small for us.",
          cue: "Rewrite with not … enough.",
          answer: "This apartment isn’t big enough for us.",
          explanation: "Not big enough means the same as too small.",
        },
      ],
    },
    {
      exercise: "unscramble",
      items: [
        {
          words: [
            "one.",
            "this",
            "as",
            "bright",
            "as",
            "isn’t",
            "one",
            "other",
            "The",
          ],
          answer: [
            "The",
            "other",
            "one",
            "isn’t",
            "as",
            "bright",
            "as",
            "this",
            "one.",
          ],
        },
        {
          words: ["convenient.", "as", "just", "it’s", "but", "True,"],
          answer: ["True,", "but", "it’s", "just", "as", "convenient."],
        },
      ],
    },
  ],
} satisfies TryItData;
