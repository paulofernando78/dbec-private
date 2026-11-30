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
              text: "She approached the transition ",
            },
            {
              blank: ["as though", "As though"],
            },
            {
              text: " uncertainty ",
            },
            {
              blank: ["were", "Were"],
            },
            {
              text: " a problem to be explored rather than avoided.",
            },
          ],
        },
        {
          block: [
            {
              text: "People reacted ",
            },
            {
              blank: ["as if", "As if"],
            },
            {
              text: " the proposal ",
            },
            {
              blank: ["threatened", "Threatened"],
            },
            {
              text: " established identities, not merely familiar routines.",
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
            "She approached the transition as though uncertainty was a problem.",
          cue: "Rewrite with the correct hypothetical form after as though.",
          answer:
            "She approached the transition as though uncertainty were a problem.",
          explanation: "Were is the hypothetical form used after as though.",
        },
      ],
    },
    {
      exercise: "unscramble",
      items: [
        {
          words: [
            "final.",
            "were",
            "decision",
            "the",
            "though",
            "as",
            "spoke",
            "She",
          ],
          answer: [
            "She",
            "spoke",
            "as",
            "though",
            "the",
            "decision",
            "were",
            "final.",
          ],
        },
        {
          words: [
            "outset.",
            "the",
            "from",
            "it",
            "shape",
            "affected",
            "those",
            "when",
            "endures",
            "change",
            "Meaningful",
          ],
          answer: [
            "Meaningful",
            "change",
            "endures",
            "when",
            "those",
            "affected",
            "shape",
            "it",
            "from",
            "the",
            "outset.",
          ],
        },
      ],
    },
  ],
} satisfies TryItData;
