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
              text: "I ",
            },
            {
              blank: ["was waiting", "Was waiting"],
            },
            {
              text: " for the bus when a cyclist dropped a bag.",
            },
          ],
        },
        {
          block: [
            {
              text: "We ",
            },
            {
              blank: ["were crossing", "Were crossing"],
            },
            {
              text: " the bridge when the storm ",
            },
            {
              blank: ["started", "Started"],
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
          sentence: "While I took photos, my phone slipped out of my hand.",
          cue: "Rewrite the longer action in the past continuous.",
          answer: "While I was taking photos, my phone slipped out of my hand.",
          explanation:
            "Use the past continuous for the action in progress after while.",
        },
      ],
    },
    {
      exercise: "unscramble",
      items: [
        {
          words: [
            "started.",
            "storm",
            "the",
            "when",
            "home",
            "driving",
            "was",
            "I",
          ],
          answer: [
            "I",
            "was",
            "driving",
            "home",
            "when",
            "the",
            "storm",
            "started.",
          ],
        },
        {
          words: [
            "out.",
            "went",
            "lights",
            "the",
            "bus,",
            "the",
            "for",
            "waiting",
            "was",
            "I",
            "While",
          ],
          answer: [
            "While",
            "I",
            "was",
            "waiting",
            "for",
            "the",
            "bus,",
            "the",
            "lights",
            "went",
            "out.",
          ],
        },
      ],
    },
  ],
} satisfies TryItData;
