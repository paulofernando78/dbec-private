import type { TryItData } from "../../../lesson-step-types";

export const tryIt = {
  type: "try-it",
  slug: "try-it",
  label: "Try it",
  instruction:
    "Complete the gaps, rewrite the regret with “wish”, then rebuild two full sentences without support.",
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
              blank: ["wish I had", "Wish I had"],
            },
            {
              text: " enough courage to apply.",
            },
          ],
        },
        {
          block: [
            {
              text: "If only I ",
            },
            {
              blank: ["had taken", "Had taken"],
            },
            {
              text: " that opportunity.",
            },
          ],
        },
      ],
    },
    {
      exercise: "transform",
      items: [
        {
          sentence: "I regret not accepting the position abroad.",
          cue: "Rewrite with “wish” and the past perfect.",
          answer: "I wish I’d accepted the position abroad.",
          explanation:
            "Use wish plus the past perfect to express regret about a past decision.",
        },
      ],
    },
    {
      exercise: "unscramble",
      items: [
        {
          words: [
            "tolerant.",
            "and",
            "independent",
            "more",
            "become",
            "have",
            "could",
            "I",
            "gone,",
            "I’d",
            "If",
          ],
          answer: [
            "If",
            "I’d",
            "gone,",
            "I",
            "could",
            "have",
            "become",
            "more",
            "independent",
            "and",
            "tolerant.",
          ],
        },
        {
          words: [
            "abroad.",
            "position",
            "volunteer",
            "a",
            "accepted",
            "I’d",
            "wish",
            "I",
          ],
          answer: [
            "I",
            "wish",
            "I’d",
            "accepted",
            "a",
            "volunteer",
            "position",
            "abroad.",
          ],
        },
      ],
    },
  ],
} satisfies TryItData;
