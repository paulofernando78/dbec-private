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
              text: "I ",
            },
            {
              blank: ["get my house cleaned", "Get my house cleaned"],
            },
            {
              text: " every week.",
            },
          ],
        },
        {
          block: [
            {
              text: "He ",
            },
            {
              blank: [
                "is having his bedroom painted",
                "Is having his bedroom painted",
              ],
            },
            {
              text: " this weekend.",
            },
          ],
        },
      ],
    },
    {
      exercise: "transform",
      items: [
        {
          sentence: "They fixed the sink.",
          cue: "Rewrite with have + object + past participle.",
          answer: "They had the sink fixed.",
          explanation:
            "Use have + object + past participle when another person performs the service.",
        },
      ],
    },
    {
      exercise: "unscramble",
      items: [
        {
          words: [
            "station.",
            "the",
            "near",
            "cut",
            "hair",
            "her",
            "gets",
            "She",
          ],
          answer: [
            "She",
            "gets",
            "her",
            "hair",
            "cut",
            "near",
            "the",
            "station.",
          ],
        },
        {
          words: ["washed?", "car", "my", "have", "I", "can", "Where"],
          answer: ["Where", "can", "I", "have", "my", "car", "washed?"],
        },
      ],
    },
  ],
} satisfies TryItData;
