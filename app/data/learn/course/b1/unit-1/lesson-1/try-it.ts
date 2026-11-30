import type { TryItData } from "../../../lesson-step-types";

export const tryIt = {
  type: "try-it",
  slug: "try-it",
  label: "Try it",
  instruction:
    "Complete the gaps, correct or rewrite the cue sentence, then rebuild two full sentences without support.",
  tasks: [
    {
      exercise: "gap-fill",
      blocks: [
        {
          block: [
            {
              text: "I like people ",
            },
            {
              blank: ["who aren’t too serious", "Who aren’t too serious"],
            },
            {
              text: ".",
            },
          ],
        },
        {
          block: [
            {
              text: "I want someone ",
            },
            {
              blank: ["who I can have fun with", "Who I can have fun with"],
            },
            {
              text: ".",
            },
          ],
        },
      ],
    },
    {
      exercise: "transform",
      items: [
        {
          sentence: "I like people. They have a good sense of humor.",
          cue: "Join the sentences with who or that.",
          answer: "I like people who have a good sense of humor.",
          explanation:
            "Who or that introduces a subject relative clause about people.",
        },
      ],
    },
    {
      exercise: "unscramble",
      items: [
        {
          words: [
            "judging.",
            "without",
            "listens",
            "who",
            "someone",
            "is",
            "friend",
            "ideal",
            "An",
          ],
          answer: [
            "An",
            "ideal",
            "friend",
            "is",
            "someone",
            "who",
            "listens",
            "without",
            "judging.",
          ],
        },
        {
          words: [
            "easily.",
            "to",
            "talk",
            "can",
            "I",
            "who",
            "someone",
            "like",
            "I’d",
          ],
          answer: [
            "I’d",
            "like",
            "someone",
            "who",
            "I",
            "can",
            "talk",
            "to",
            "easily.",
          ],
        },
      ],
    },
  ],
} satisfies TryItData;
