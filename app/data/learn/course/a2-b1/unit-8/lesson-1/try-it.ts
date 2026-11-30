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
            { text: "Graduation day is a day " },
            {
              blank: [
                "when students celebrate their achievements",
                "When students celebrate their achievements",
              ],
            },
            { text: "." },
          ],
        },
        {
          block: [
            { text: "June 21 is the day " },
            {
              blank: [
                "when our town holds its summer festival",
                "When our town holds its summer festival",
              ],
            },
            { text: "." },
          ],
        },
      ],
    },
    {
      exercise: "transform",
      items: [
        {
          sentence: "June is the month. Our town holds its festival then.",
          cue: "Rewrite as one sentence with when.",
          answer: "June is the month when our town holds its festival.",
          explanation:
            "When introduces a relative clause that describes the month.",
        },
      ],
    },
    {
      exercise: "unscramble",
      items: [
        {
          words: [
            "place?",
            "takes",
            "parade",
            "the",
            "when",
            "day",
            "the",
            "that",
            "Is",
          ],
          answer: [
            "Is",
            "that",
            "the",
            "day",
            "when",
            "the",
            "parade",
            "takes",
            "place?",
          ],
        },
        {
          words: [
            "together.",
            "celebrate",
            "families",
            "when",
            "time",
            "a",
            "It’s",
          ],
          answer: [
            "It’s",
            "a",
            "time",
            "when",
            "families",
            "celebrate",
            "together.",
          ],
        },
      ],
    },
  ],
} satisfies TryItData;
