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
            { text: "My main concern is " },
            {
              blank: [
                "whether the charge will continue",
                "Whether the charge will continue",
              ],
            },
            { text: "." },
          ],
        },
        {
          block: [
            { text: "The unexplained charge left me " },
            { blank: ["baffled and frustrated", "Baffled and frustrated"] },
            { text: "." },
          ],
        },
      ],
    },
    {
      exercise: "transform",
      items: [
        {
          sentence: "How could anyone activate it without permission?",
          cue: "Rewrite as an indirect question beginning with I wonder.",
          answer: "I wonder how anyone could activate it without permission.",
          explanation:
            "An indirect question keeps statement word order after the question word.",
        },
      ],
    },
    {
      exercise: "unscramble",
      items: [
        {
          words: [
            "month.",
            "this",
            "increased",
            "bill",
            "my",
            "why",
            "know",
            "to",
            "like",
            "I’d",
          ],
          answer: [
            "I’d",
            "like",
            "to",
            "know",
            "why",
            "my",
            "bill",
            "increased",
            "this",
            "month.",
          ],
        },
        {
          words: [
            "request.",
            "didn’t",
            "I",
            "something",
            "for",
            "charged",
            "be",
            "to",
            "continue",
            "I’ll",
            "whether",
            "is",
            "concern",
            "main",
            "My",
          ],
          answer: [
            "My",
            "main",
            "concern",
            "is",
            "whether",
            "I’ll",
            "continue",
            "to",
            "be",
            "charged",
            "for",
            "something",
            "I",
            "didn’t",
            "request.",
          ],
        },
      ],
    },
  ],
} satisfies TryItData;
