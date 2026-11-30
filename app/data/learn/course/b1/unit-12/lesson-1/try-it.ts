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
              blank: ["To attract", "to attract"],
            },
            {
              text: " talented professionals, a company should offer competitive salaries.",
            },
          ],
        },
        {
          block: [
            {
              text: "For a small company ",
            },
            {
              blank: ["to be profitable", "To be profitable"],
            },
            {
              text: ", it should have a good marketing plan.",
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
            "A company wants to attract talented professionals. It should offer competitive salaries.",
          cue: "Combine the ideas with an infinitive clause of purpose.",
          answer:
            "To attract talented professionals, a company should offer competitive salaries.",
          explanation:
            "An infinitive clause at the beginning of the sentence explains purpose.",
        },
      ],
    },
    {
      exercise: "unscramble",
      items: [
        {
          words: [
            "adaptable.",
            "remain",
            "to",
            "need",
            "you",
            "field,",
            "this",
            "in",
            "succeed",
            "To",
          ],
          answer: [
            "To",
            "succeed",
            "in",
            "this",
            "field,",
            "you",
            "need",
            "to",
            "remain",
            "adaptable.",
          ],
        },
        {
          words: [
            "learning.",
            "keep",
            "to",
            "willing",
            "being",
            "is",
            "quality",
            "important",
            "most",
            "The",
          ],
          answer: [
            "The",
            "most",
            "important",
            "quality",
            "is",
            "being",
            "willing",
            "to",
            "keep",
            "learning.",
          ],
        },
      ],
    },
  ],
} satisfies TryItData;
