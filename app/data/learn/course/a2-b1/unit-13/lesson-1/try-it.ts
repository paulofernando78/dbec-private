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
            {
              text: "That nature documentary sounds ",
            },
            {
              blank: ["inspiring", "Inspiring"],
            },
            {
              text: ".",
            },
          ],
        },
        {
          block: [
            {
              text: "I’m still ",
            },
            {
              blank: ["confused", "Confused"],
            },
            {
              text: " by the first chapter.",
            },
          ],
        },
      ],
    },
    {
      exercise: "transform",
      items: [
        {
          sentence: "The mystery novel seems confused at first.",
          cue: "Correct the adjective form.",
          answer: "The mystery novel seems confusing at first.",
          explanation:
            "Use an -ing adjective to describe the thing that causes the feeling.",
        },
      ],
    },
    {
      exercise: "unscramble",
      items: [
        {
          words: [
            "relaxing.",
            "is",
            "show",
            "cooking",
            "new",
            "the",
            "think",
            "I",
          ],
          answer: [
            "I",
            "think",
            "the",
            "new",
            "cooking",
            "show",
            "is",
            "relaxing.",
          ],
        },
        {
          words: [
            "rescuers.",
            "wildlife",
            "about",
            "stories",
            "by",
            "inspired",
            "I’m",
          ],
          answer: [
            "I’m",
            "inspired",
            "by",
            "stories",
            "about",
            "wildlife",
            "rescuers.",
          ],
        },
      ],
    },
  ],
} satisfies TryItData;
