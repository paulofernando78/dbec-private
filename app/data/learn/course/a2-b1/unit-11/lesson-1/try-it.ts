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
            {
              text: "The Mona Lisa ",
            },
            {
              blank: ["was painted by", "Was painted by"],
            },
            {
              text: " Leonardo da Vinci.",
            },
          ],
        },
        {
          block: [
            {
              text: "The Eiffel Tower ",
            },
            {
              blank: ["was built by", "Was built by"],
            },
            {
              text: " Gustave Eiffel’s company.",
            },
          ],
        },
      ],
    },
    {
      exercise: "transform",
      items: [
        {
          sentence: "I. M. Pei designed the Louvre Pyramid.",
          cue: "Rewrite in the past passive with by.",
          answer: "The Louvre Pyramid was designed by I. M. Pei.",
          explanation:
            "Make the work the subject and put the creator after by.",
        },
      ],
    },
    {
      exercise: "unscramble",
      items: [
        {
          words: ["Vinci.", "da", "Leonardo", "by", "painted", "was", "It"],
          answer: ["It", "was", "painted", "by", "Leonardo", "da", "Vinci."],
        },
        {
          words: ["architect.", "famous", "a", "by", "designed", "was", "It"],
          answer: ["It", "was", "designed", "by", "a", "famous", "architect."],
        },
      ],
    },
  ],
} satisfies TryItData;
