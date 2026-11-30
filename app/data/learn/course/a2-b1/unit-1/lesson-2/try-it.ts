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
            { text: "I " },
            { blank: ["used to walk", "Used to walk"] },
            { text: " to school every day. My friends and I " },
            { blank: ["used to spend", "Used to spend"] },
            { text: " every afternoon at the park." },
          ],
        },
        {
          block: [
            { text: "Did you " },
            { blank: ["use to play", "Use to play"] },
            { text: " outside after school? — Yes, I " },
            { blank: ["did", "Did"] },
            { text: "." },
          ],
        },
      ],
    },
    {
      exercise: "transform",
      items: [
        {
          sentence: "I used to own a phone.",
          cue: "Rewrite in the negative with didn’t.",
          answer: "I didn’t use to own a phone.",
          explanation: "After didn’t, use the base form use to.",
        },
      ],
    },
    {
      exercise: "unscramble",
      items: [
        {
          words: [
            "day.",
            "every",
            "school",
            "to",
            "bike",
            "my",
            "ride",
            "to",
            "used",
            "I",
          ],
          answer: [
            "I",
            "used",
            "to",
            "ride",
            "my",
            "bike",
            "to",
            "school",
            "every",
            "day.",
          ],
        },
        {
          words: [
            "school?",
            "after",
            "outside",
            "play",
            "to",
            "use",
            "you",
            "Did",
          ],
          answer: [
            "Did",
            "you",
            "use",
            "to",
            "play",
            "outside",
            "after",
            "school?",
          ],
        },
      ],
    },
  ],
} satisfies TryItData;
