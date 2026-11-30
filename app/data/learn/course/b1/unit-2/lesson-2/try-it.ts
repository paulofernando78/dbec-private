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
              text: "Being a nurse sounds ",
            },
            {
              blank: ["more challenging than", "More challenging than"],
            },
            {
              text: " being an accountant.",
            },
          ],
        },
        {
          block: [
            {
              text: "A surgeon ",
            },
            {
              blank: ["earns more than", "Earns more than"],
            },
            {
              text: " a tour guide.",
            },
          ],
        },
      ],
    },
    {
      exercise: "transform",
      items: [
        {
          sentence: "Being an accountant is not as exciting as being a nurse.",
          cue: "Rewrite with less … than.",
          answer: "Being an accountant is less exciting than being a nurse.",
          explanation:
            "Less + adjective + than reverses a comparison with more … than.",
        },
      ],
    },
    {
      exercise: "unscramble",
      items: [
        {
          words: [
            "accounting.",
            "than",
            "demanding",
            "emotionally",
            "more",
            "is",
            "Nursing",
          ],
          answer: [
            "Nursing",
            "is",
            "more",
            "emotionally",
            "demanding",
            "than",
            "accounting.",
          ],
        },
        {
          words: [
            "decision-making.",
            "in",
            "involved",
            "more",
            "usually",
            "are",
            "Managers",
          ],
          answer: [
            "Managers",
            "are",
            "usually",
            "more",
            "involved",
            "in",
            "decision-making.",
          ],
        },
      ],
    },
  ],
} satisfies TryItData;
