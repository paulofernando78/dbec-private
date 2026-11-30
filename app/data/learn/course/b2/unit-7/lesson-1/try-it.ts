import type { TryItData } from "../../../lesson-step-types";

export const tryIt = {
  type: "try-it",
  slug: "try-it",
  label: "Try it",
  instruction:
    "Complete the gaps, rewrite the cue sentence, then rebuild two full sentences without support.",
  tasks: [
    {
      exercise: "gap-fill",
      blocks: [
        {
          block: [
            {
              text: "More employees ",
            },
            {
              blank: ["are being allowed", "Are being allowed"],
            },
            {
              text: " to work remotely.",
            },
          ],
        },
        {
          block: [
            {
              text: "Cloud access ",
            },
            {
              blank: ["has been expanded", "Has been expanded"],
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
          sentence:
            "They will introduce stronger security controls next month.",
          cue: "Rewrite in the future passive with will.",
          answer: "Stronger security controls will be introduced next month.",
          explanation:
            "The object becomes the subject and will is followed by be and the past participle.",
        },
      ],
    },
    {
      exercise: "unscramble",
      items: [
        {
          words: [
            "anywhere.",
            "almost",
            "from",
            "opened",
            "be",
            "can",
            "files",
            "so",
            "expanded,",
            "been",
            "also",
            "has",
            "access",
            "Cloud",
          ],
          answer: [
            "Cloud",
            "access",
            "has",
            "also",
            "been",
            "expanded,",
            "so",
            "files",
            "can",
            "be",
            "opened",
            "from",
            "almost",
            "anywhere.",
          ],
        },
        {
          words: ["automated.", "be", "to", "going", "are", "tasks", "Routine"],
          answer: [
            "Routine",
            "tasks",
            "are",
            "going",
            "to",
            "be",
            "automated.",
          ],
        },
      ],
    },
  ],
} satisfies TryItData;
