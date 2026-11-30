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
              blank: [
                "Wherever field researchers work",
                "wherever field researchers work",
              ],
            },
            {
              text: ", they must adapt their methods to local ecological conditions.",
            },
          ],
        },
        {
          block: [
            {
              blank: [
                "Whenever communities participate",
                "whenever communities participate",
              ],
            },
            {
              text: " in conservation, projects tend to achieve more durable results.",
            },
          ],
        },
      ],
    },
    {
      exercise: "transform",
      items: [
        {
          sentence:
            "At any time communities participate in conservation, projects achieve more durable results.",
          cue: "Rewrite with whenever.",
          answer:
            "Whenever communities participate in conservation, projects achieve more durable results.",
          explanation: "Whenever means at any time that.",
        },
      ],
    },
    {
      exercise: "unscramble",
      items: [
        {
          words: ["love.", "of", "labour", "a", "is", "It"],
          answer: ["It", "is", "a", "labour", "of", "love."],
        },
        {
          words: [
            "works.",
            "science",
            "how",
            "me",
            "showed",
            "trained",
            "she",
            "where",
            "reserve",
            "The",
          ],
          answer: [
            "The",
            "reserve",
            "where",
            "she",
            "trained",
            "showed",
            "me",
            "how",
            "science",
            "works.",
          ],
        },
      ],
    },
  ],
} satisfies TryItData;
