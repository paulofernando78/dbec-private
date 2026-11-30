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
              blank: ["like it when", "Like it when"],
            },
            {
              text: " my roommate cleans the apartment.",
            },
          ],
        },
        {
          block: [
            {
              text: "It ",
            },
            {
              blank: ["bothers me when", "Bothers me when"],
            },
            {
              text: " my doctor arrives late.",
            },
          ],
        },
      ],
    },
    {
      exercise: "transform",
      items: [
        {
          sentence: "I don’t like it when people avoid honest conversations.",
          cue: "Rewrite with can’t stand.",
          answer: "I can’t stand it when people avoid honest conversations.",
          explanation:
            "Can’t stand it when expresses a strong negative reaction.",
        },
      ],
    },
    {
      exercise: "unscramble",
      items: [
        {
          words: ["together.", "comes", "plan", "a", "when", "it", "love", "I"],
          answer: [
            "I",
            "love",
            "it",
            "when",
            "a",
            "plan",
            "comes",
            "together.",
          ],
        },
        {
          words: [
            "time.",
            "on",
            "arrive",
            "people",
            "when",
            "it",
            "appreciate",
            "I",
          ],
          answer: [
            "I",
            "appreciate",
            "it",
            "when",
            "people",
            "arrive",
            "on",
            "time.",
          ],
        },
      ],
    },
  ],
} satisfies TryItData;
