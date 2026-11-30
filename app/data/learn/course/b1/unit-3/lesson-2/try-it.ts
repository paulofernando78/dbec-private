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
              text: "Could you tell Mary ",
            },
            {
              blank: [
                "that she left her phone in my car",
                "That she left her phone in my car",
              ],
            },
            {
              text: "?",
            },
          ],
        },
        {
          block: [
            {
              text: "Can you tell Mary ",
            },
            {
              blank: ["not to forget", "Not to forget"],
            },
            {
              text: " the reports?",
            },
          ],
        },
      ],
    },
    {
      exercise: "transform",
      items: [
        {
          sentence: "Can you ask her, “Has she graded our tests yet?”",
          cue: "Rewrite as an indirect question with if.",
          answer: "Can you ask her if she’s graded our tests yet?",
          explanation:
            "An indirect Yes/No question uses if and statement word order.",
        },
      ],
    },
    {
      exercise: "unscramble",
      items: [
        {
          words: [
            "moved?",
            "has",
            "meeting",
            "the",
            "that",
            "Nina",
            "tell",
            "you",
            "Could",
          ],
          answer: [
            "Could",
            "you",
            "tell",
            "Nina",
            "that",
            "the",
            "meeting",
            "has",
            "moved?",
          ],
        },
        {
          words: [
            "downstairs?",
            "wait",
            "to",
            "not",
            "them",
            "tell",
            "you",
            "Would",
          ],
          answer: [
            "Would",
            "you",
            "tell",
            "them",
            "not",
            "to",
            "wait",
            "downstairs?",
          ],
        },
      ],
    },
  ],
} satisfies TryItData;
