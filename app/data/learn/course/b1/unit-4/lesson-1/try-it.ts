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
              text: "While I ",
            },
            {
              blank: ["was working out", "Was working out"],
            },
            {
              text: ", the app calculated how many calories I burned.",
            },
          ],
        },
        {
          block: [
            {
              text: "A man ",
            },
            {
              blank: ["was looking", "Was looking"],
            },
            {
              text: " for his cat when he ",
            },
            {
              blank: ["found", "Found"],
            },
            {
              text: " a suspicious package.",
            },
          ],
        },
      ],
    },
    {
      exercise: "transform",
      items: [
        {
          sentence: "I walked home. I heard a loud crash.",
          cue: "Join the sentences with when and the past continuous.",
          answer: "I was walking home when I heard a loud crash.",
          explanation:
            "The past continuous describes the action in progress; the simple past describes the interrupting event.",
        },
      ],
    },
    {
      exercise: "unscramble",
      items: [
        {
          words: [
            "driver.",
            "the",
            "checked",
            "I",
            "help,",
            "for",
            "calling",
            "were",
            "people",
            "While",
          ],
          answer: [
            "While",
            "people",
            "were",
            "calling",
            "for",
            "help,",
            "I",
            "checked",
            "the",
            "driver.",
          ],
        },
        {
          words: [
            "down.",
            "slowed",
            "traffic",
            "so",
            "heavier,",
            "getting",
            "was",
            "rain",
            "The",
          ],
          answer: [
            "The",
            "rain",
            "was",
            "getting",
            "heavier,",
            "so",
            "traffic",
            "slowed",
            "down.",
          ],
        },
      ],
    },
  ],
} satisfies TryItData;
