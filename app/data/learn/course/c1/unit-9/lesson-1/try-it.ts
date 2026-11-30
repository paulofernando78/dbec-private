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
                "Whoever takes responsibility for an animal",
                "whoever takes responsibility for an animal",
              ],
            },
            {
              text: " must be prepared to meet its needs throughout its life.",
            },
          ],
        },
        {
          block: [
            {
              blank: [
                "Whatever intelligence we recognize",
                "whatever intelligence we recognize",
              ],
            },
            {
              text: " in other species should influence how we justify using them.",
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
            "Anyone who takes responsibility for an animal must be prepared to meet its needs.",
          cue: "Rewrite with whoever.",
          answer:
            "Whoever takes responsibility for an animal must be prepared to meet its needs.",
          explanation: "Whoever means anyone who.",
        },
      ],
    },
    {
      exercise: "unscramble",
      items: [
        {
          words: [
            "needs.",
            "its",
            "meet",
            "must",
            "responsibility",
            "takes",
            "Whoever",
          ],
          answer: [
            "Whoever",
            "takes",
            "responsibility",
            "must",
            "meet",
            "its",
            "needs.",
          ],
        },
        {
          words: [
            "survival.",
            "population",
            "against",
            "welfare",
            "individual",
            "balances",
            "conservation",
            "Ethical",
          ],
          answer: [
            "Ethical",
            "conservation",
            "balances",
            "individual",
            "welfare",
            "against",
            "population",
            "survival.",
          ],
        },
      ],
    },
  ],
} satisfies TryItData;
