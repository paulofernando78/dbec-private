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
              text: "The oven ",
            },
            {
              blank: ["needs adjusting", "Needs adjusting"],
            },
            {
              text: ". The alarm ",
            },
            {
              blank: ["needs fixing", "Needs fixing"],
            },
            {
              text: ".",
            },
          ],
        },
        {
          block: [
            {
              text: "Everything ",
            },
            {
              blank: ["keeps burning", "Keeps burning"],
            },
            {
              text: ". The alarm ",
            },
            {
              blank: ["keeps going off", "Keeps going off"],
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
          sentence: "The printer needs replacing.",
          cue: "Rewrite with a passive infinitive.",
          answer: "The printer needs to be replaced.",
          explanation:
            "Need + to be + past participle has the same meaning as need + gerund.",
        },
      ],
    },
    {
      exercise: "unscramble",
      items: [
        {
          words: [
            "serviced.",
            "be",
            "to",
            "needs",
            "conditioner",
            "air",
            "The",
          ],
          answer: [
            "The",
            "air",
            "conditioner",
            "needs",
            "to",
            "be",
            "serviced.",
          ],
        },
        {
          words: [
            "night.",
            "the",
            "of",
            "middle",
            "the",
            "in",
            "off",
            "going",
            "keeps",
            "alarm",
            "The",
          ],
          answer: [
            "The",
            "alarm",
            "keeps",
            "going",
            "off",
            "in",
            "the",
            "middle",
            "of",
            "the",
            "night.",
          ],
        },
      ],
    },
  ],
} satisfies TryItData;
