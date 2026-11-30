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
              text: "He ",
            },
            {
              blank: ["must have fallen", "Must have fallen"],
            },
            {
              text: " asleep.",
            },
          ],
        },
        {
          block: [
            {
              text: "They may have ",
            },
            {
              blank: ["taken the wrong exit", "Taken the wrong exit"],
            },
            {
              text: " or ",
            },
            {
              blank: [
                "misunderstood the directions",
                "Misunderstood the directions",
              ],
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
          sentence: "I’m almost certain he forgot about the meeting.",
          cue: "Rewrite with must have and the past participle.",
          answer: "He must have forgotten about the meeting.",
          explanation:
            "Must have + past participle gives an explanation you believe is almost certain.",
        },
      ],
    },
    {
      exercise: "unscramble",
      items: [
        {
          words: [
            "delay.",
            "the",
            "caused",
            "have",
            "could",
            "closure",
            "road",
            "A",
          ],
          answer: [
            "A",
            "road",
            "closure",
            "could",
            "have",
            "caused",
            "the",
            "delay.",
          ],
        },
        {
          words: [
            "outside.",
            "isn’t",
            "car",
            "their",
            "because",
            "yet",
            "arrived",
            "have",
            "can’t",
            "They",
          ],
          answer: [
            "They",
            "can’t",
            "have",
            "arrived",
            "yet",
            "because",
            "their",
            "car",
            "isn’t",
            "outside.",
          ],
        },
      ],
    },
  ],
} satisfies TryItData;
