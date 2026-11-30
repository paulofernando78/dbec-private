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
              text: "The ",
            },
            {
              blank: ["more closely", "More closely"],
            },
            {
              text: " I listen to the ",
            },
            {
              blank: ["arrangement", "Arrangement"],
            },
            {
              text: ", the ",
            },
            {
              blank: ["more restrained", "More restrained"],
            },
            {
              text: " the performance seems.",
            },
          ],
        },
        {
          block: [
            {
              text: "The ",
            },
            {
              blank: ["less predictable", "Less predictable"],
            },
            {
              text: " the rhythm is, the ",
            },
            {
              blank: ["more actively", "More actively"],
            },
            {
              text: " the listener has to engage with it.",
            },
          ],
        },
      ],
    },
    {
      exercise: "transform",
      items: [
        {
          sentence: "I listen closely. The performance seems more restrained.",
          cue: "Rewrite with a double comparative.",
          answer:
            "The more closely I listen, the more restrained the performance seems.",
          explanation:
            "The more …, the more … links two changes that happen together.",
        },
      ],
    },
    {
      exercise: "unscramble",
      items: [
        {
          words: [
            "sophisticated.",
            "remaining",
            "while",
            "direct",
            "emotionally",
            "be",
            "can",
            "Music",
          ],
          answer: [
            "Music",
            "can",
            "be",
            "emotionally",
            "direct",
            "while",
            "remaining",
            "sophisticated.",
          ],
        },
        {
          words: [
            "me.",
            "surprises",
            "arrangement",
            "the",
            "less",
            "the",
            "is,",
            "melody",
            "the",
            "predictable",
            "more",
            "The",
          ],
          answer: [
            "The",
            "more",
            "predictable",
            "the",
            "melody",
            "is,",
            "the",
            "less",
            "the",
            "arrangement",
            "surprises",
            "me.",
          ],
        },
      ],
    },
  ],
} satisfies TryItData;
