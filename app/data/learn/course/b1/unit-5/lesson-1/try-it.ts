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
              text: "Trying new foods is something I’d be ",
            },
            {
              blank: ["enthusiastic", "Enthusiastic"],
            },
            {
              text: " about, but speaking a foreign language might make me feel ",
            },
            {
              blank: ["insecure", "Insecure"],
            },
            {
              text: ".",
            },
          ],
        },
        {
          block: [
            {
              text: "The people ",
            },
            {
              blank: ["who I’d miss the most", "Who I’d miss the most"],
            },
            {
              text: " are my parents.",
            },
          ],
        },
      ],
    },
    {
      exercise: "transform",
      items: [
        {
          sentence: "I’d really miss hanging out with my friends.",
          cue: "Rewrite with one thing that I’d really miss.",
          answer:
            "One thing that I’d really miss is hanging out with my friends.",
          explanation:
            "A noun phrase with a relative clause can name what you would miss.",
        },
      ],
    },
    {
      exercise: "unscramble",
      items: [
        {
          words: [
            "perspective.",
            "your",
            "changes",
            "that",
            "experience",
            "an",
            "is",
            "abroad",
            "Living",
          ],
          answer: [
            "Living",
            "abroad",
            "is",
            "an",
            "experience",
            "that",
            "changes",
            "your",
            "perspective.",
          ],
        },
        {
          words: [
            "patience.",
            "takes",
            "that",
            "something",
            "is",
            "customs",
            "local",
            "Learning",
          ],
          answer: [
            "Learning",
            "local",
            "customs",
            "is",
            "something",
            "that",
            "takes",
            "patience.",
          ],
        },
      ],
    },
  ],
} satisfies TryItData;
