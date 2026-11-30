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
              text: "Admittedly, the film is ",
            },
            {
              blank: ["visually arresting", "Visually arresting"],
            },
            {
              text: "; ",
            },
            {
              blank: ["narratively, however", "Narratively, however"],
            },
            {
              text: ", it never quite ",
            },
            {
              blank: ["finds its footing", "Finds its footing"],
            },
            {
              text: ".",
            },
          ],
        },
        {
          block: [
            {
              blank: ["Curiously", "curiously"],
            },
            {
              text: ", audiences have embraced genres that critics had repeatedly declared exhausted.",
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
            "The film is visually arresting. It never quite finds its footing narratively.",
          cue: "Combine with admittedly and however.",
          answer:
            "Admittedly, the film is visually arresting; narratively, however, it never quite finds its footing.",
          explanation:
            "Admittedly concedes a point; however signals the contrasting evaluation.",
        },
      ],
    },
    {
      exercise: "unscramble",
      items: [
        {
          words: [
            "cruel.",
            "being",
            "without",
            "unsettling",
            "is",
            "documentary",
            "The",
          ],
          answer: [
            "The",
            "documentary",
            "is",
            "unsettling",
            "without",
            "being",
            "cruel.",
          ],
        },
        {
          words: [
            "explain.",
            "to",
            "refusal",
            "its",
            "was",
            "compelling",
            "most",
            "found",
            "I",
            "What",
          ],
          answer: [
            "What",
            "I",
            "found",
            "most",
            "compelling",
            "was",
            "its",
            "refusal",
            "to",
            "explain.",
          ],
        },
      ],
    },
  ],
} satisfies TryItData;
