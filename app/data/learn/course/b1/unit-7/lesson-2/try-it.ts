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
              text: "One way to reduce waste is ",
            },
            {
              blank: ["to repair more products", "To repair more products"],
            },
            {
              text: ".",
            },
          ],
        },
        {
          block: [
            {
              text: "The best way to fight unemployment is ",
            },
            {
              blank: ["to create", "To create"],
            },
            {
              text: " more jobs and invest in education.",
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
            "We should talk to the company’s management. That is one way to change things.",
          cue: "Rewrite with one way to … is to …",
          answer:
            "One way to change things is to talk to the company’s management.",
          explanation:
            "One way to + verb … is to + verb presents a possible solution.",
        },
      ],
    },
    {
      exercise: "unscramble",
      items: [
        {
          words: [
            "story.",
            "a",
            "run",
            "to",
            "station",
            "news",
            "a",
            "get",
            "to",
            "is",
            "them",
            "stop",
            "to",
            "way",
            "Another",
          ],
          answer: [
            "Another",
            "way",
            "to",
            "stop",
            "them",
            "is",
            "to",
            "get",
            "a",
            "news",
            "station",
            "to",
            "run",
            "a",
            "story.",
          ],
        },
        {
          words: [
            "wasted.",
            "being",
            "from",
            "food",
            "prevent",
            "to",
            "systems",
            "better",
            "need",
            "We",
          ],
          answer: [
            "We",
            "need",
            "better",
            "systems",
            "to",
            "prevent",
            "food",
            "from",
            "being",
            "wasted.",
          ],
        },
      ],
    },
  ],
} satisfies TryItData;
