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
              text: "You ",
            },
            {
              blank: ["should have backed up", "Should have backed up"],
            },
            {
              text: " your files.",
            },
          ],
        },
        {
          block: [
            {
              text: "You ",
            },
            {
              blank: ["shouldn’t have ignored", "Shouldn’t have ignored"],
            },
            {
              text: " the warning message.",
            },
          ],
        },
      ],
    },
    {
      exercise: "transform",
      items: [
        {
          sentence: "I restarted the computer repeatedly.",
          cue: "Rewrite as an imagined past action with wouldn’t have.",
          answer: "I wouldn’t have restarted the computer repeatedly.",
          explanation:
            "Use wouldn’t have + past participle for an imagined action you would have avoided.",
        },
      ],
    },
    {
      exercise: "unscramble",
      items: [
        {
          words: ["support.", "technical", "contacted", "have", "would", "I"],
          answer: ["I", "would", "have", "contacted", "technical", "support."],
        },
        {
          words: [
            "message.",
            "warning",
            "the",
            "ignored",
            "have",
            "shouldn’t",
            "You",
          ],
          answer: [
            "You",
            "shouldn’t",
            "have",
            "ignored",
            "the",
            "warning",
            "message.",
          ],
        },
      ],
    },
  ],
} satisfies TryItData;
