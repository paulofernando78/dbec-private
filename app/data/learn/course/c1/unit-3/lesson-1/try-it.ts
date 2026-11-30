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
              blank: ["The potential", "the potential"],
            },
            {
              text: " of gene-editing is ",
            },
            {
              blank: ["immense", "Immense"],
            },
            {
              text: ", yet ",
            },
            {
              blank: ["the ethical safeguards", "The ethical safeguards"],
            },
            {
              text: " remain ",
            },
            {
              blank: ["unevenly developed", "Unevenly developed"],
            },
            {
              text: ".",
            },
          ],
        },
        {
          block: [
            {
              text: "Innovation is not ",
            },
            {
              blank: ["inherently beneficial", "Inherently beneficial"],
            },
            {
              text: "; its value depends on who controls it and who ",
            },
            {
              blank: ["bears the risk", "Bears the risk"],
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
          sentence: "Gene-editing has immense potential.",
          cue: "Rewrite with the potential of.",
          answer: "The potential of gene-editing is immense.",
          explanation:
            "The abstract noun potential takes the definite article here.",
        },
      ],
    },
    {
      exercise: "unscramble",
      items: [
        {
          words: [
            "consequences.",
            "irreversible",
            "create",
            "may",
            "breakthrough",
            "A",
          ],
          answer: [
            "A",
            "breakthrough",
            "may",
            "create",
            "irreversible",
            "consequences.",
          ],
        },
        {
          words: [
            "sector.",
            "the",
            "across",
            "developed",
            "unevenly",
            "remain",
            "safeguards",
            "ethical",
            "The",
          ],
          answer: [
            "The",
            "ethical",
            "safeguards",
            "remain",
            "unevenly",
            "developed",
            "across",
            "the",
            "sector.",
          ],
        },
      ],
    },
  ],
} satisfies TryItData;
