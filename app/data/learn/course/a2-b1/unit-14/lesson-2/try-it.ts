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
              blank: ["can take", "Can take"],
            },
            {
              text: " photos in the lobby.",
            },
          ],
        },
        {
          block: [
            {
              text: "You ",
            },
            {
              blank: ["have to leave", "Have to leave"],
            },
            {
              text: " large backpacks downstairs.",
            },
          ],
        },
      ],
    },
    {
      exercise: "transform",
      items: [
        {
          sentence: "You’re allowed to use the free lockers.",
          cue: "Rewrite with can.",
          answer: "You can use the free lockers.",
          explanation: "Can + base verb expresses permission.",
        },
      ],
    },
    {
      exercise: "unscramble",
      items: [
        {
          words: [
            "desk.",
            "the",
            "at",
            "camera",
            "your",
            "leave",
            "to",
            "have",
            "don’t",
            "You",
          ],
          answer: [
            "You",
            "don’t",
            "have",
            "to",
            "leave",
            "your",
            "camera",
            "at",
            "the",
            "desk.",
          ],
        },
        {
          words: ["galleries.", "the", "in", "allowed", "aren’t", "Drinks"],
          answer: ["Drinks", "aren’t", "allowed", "in", "the", "galleries."],
        },
      ],
    },
  ],
} satisfies TryItData;
