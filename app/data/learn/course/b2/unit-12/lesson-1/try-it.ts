import type { TryItData } from "../../../lesson-step-types";

export const tryIt = {
  type: "try-it",
  slug: "try-it",
  label: "Try it",
  instruction:
    "Complete the gaps, rewrite the sentence in the future perfect, then rebuild two full sentences without support.",
  tasks: [
    {
      exercise: "gap-fill",
      blocks: [
        {
          block: [
            {
              text: "By this time next year, your confidence ",
            },
            {
              blank: ["will have increased", "Will have increased"],
            },
            {
              text: ".",
            },
          ],
        },
        {
          block: [
            {
              text: "You’ll ",
            },
            {
              blank: ["adjust to", "Adjust to"],
            },
            {
              text: " the culture and ",
            },
            {
              blank: ["get accustomed to", "Get accustomed to"],
            },
            {
              text: " daily life.",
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
            "By the end of the program, I will become familiar with local customs.",
          cue: "Rewrite with the future perfect, using “will have” plus a past participle.",
          answer:
            "By the end of the program, I will have become familiar with local customs.",
          explanation:
            "Use will have plus the past participle for a state reached by a future deadline.",
        },
      ],
    },
    {
      exercise: "unscramble",
      items: [
        {
          words: [
            "months.",
            "eighteen",
            "for",
            "French",
            "studying",
            "been",
            "have",
            "I’ll",
            "program,",
            "the",
            "of",
            "end",
            "the",
            "By",
          ],
          answer: [
            "By",
            "the",
            "end",
            "of",
            "the",
            "program,",
            "I’ll",
            "have",
            "been",
            "studying",
            "French",
            "for",
            "eighteen",
            "months.",
          ],
        },
        {
          words: [
            "life.",
            "daily",
            "to",
            "accustomed",
            "get",
            "and",
            "culture",
            "the",
            "to",
            "adjust",
            "You’ll",
          ],
          answer: [
            "You’ll",
            "adjust",
            "to",
            "the",
            "culture",
            "and",
            "get",
            "accustomed",
            "to",
            "daily",
            "life.",
          ],
        },
      ],
    },
  ],
} satisfies TryItData;
