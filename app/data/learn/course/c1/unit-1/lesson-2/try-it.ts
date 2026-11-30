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
              blank: ["Maintaining a friendship", "maintaining a friendship"],
            },
            {
              text: " often means ",
            },
            {
              blank: ["making room for it", "Making room for it"],
            },
            {
              text: " rather than ",
            },
            {
              blank: ["waiting", "Waiting"],
            },
            {
              text: " for time to appear.",
            },
          ],
        },
        {
          block: [
            {
              text: "I take your point, though ",
            },
            {
              blank: ["reconnecting", "Reconnecting"],
            },
            {
              text: " after years apart can feel surprisingly natural.",
            },
          ],
        },
      ],
    },
    {
      exercise: "correct",
      items: [
        {
          sentence: "I avoid to express my feelings in public.",
          answer: "I avoid expressing my feelings in public.",
          explanation: "Avoid is followed by a gerund.",
        },
      ],
    },
    {
      exercise: "unscramble",
      items: [
        {
          words: ["first.", "out", "reaching", "worth", "It’s"],
          answer: ["It’s", "worth", "reaching", "out", "first."],
        },
        {
          words: ["habit.", "the", "rebuild", "to", "agreed", "We"],
          answer: ["We", "agreed", "to", "rebuild", "the", "habit."],
        },
      ],
    },
  ],
} satisfies TryItData;
