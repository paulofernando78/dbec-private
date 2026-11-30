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
              text: "It is often ",
            },
            {
              blank: ["claimed that", "Claimed that"],
            },
            {
              text: " superstitions persist because they offer an ",
            },
            {
              blank: ["illusion of control", "Illusion of control"],
            },
            {
              text: ".",
            },
          ],
        },
        {
          block: [
            {
              text: "Research ",
            },
            {
              blank: ["suggests that", "Suggests that"],
            },
            {
              text: " rituals can reduce anxiety even when people recognize their ",
            },
            {
              blank: ["irrational basis", "Irrational basis"],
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
            "People often claim that superstitions persist because they offer an illusion of control.",
          cue: "Rewrite with a passive reporting clause.",
          answer:
            "It is often claimed that superstitions persist because they offer an illusion of control.",
          explanation:
            "It is claimed that … reports a general belief without naming the source.",
        },
      ],
    },
    {
      exercise: "unscramble",
      items: [
        {
          words: [
            "control.",
            "of",
            "illusion",
            "an",
            "offers",
            "ritual",
            "The",
          ],
          answer: [
            "The",
            "ritual",
            "offers",
            "an",
            "illusion",
            "of",
            "control.",
          ],
        },
        {
          words: [
            "caution.",
            "as",
            "regarded",
            "be",
            "may",
            "superstition",
            "as",
            "counts",
            "What",
          ],
          answer: [
            "What",
            "counts",
            "as",
            "superstition",
            "may",
            "be",
            "regarded",
            "as",
            "caution.",
          ],
        },
      ],
    },
  ],
} satisfies TryItData;
