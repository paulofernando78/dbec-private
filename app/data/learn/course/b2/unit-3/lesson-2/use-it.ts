import type { UseItData } from "../../../lesson-step-types";

export const useIt = {
  type: "use-it",
  slug: "use-it",
  label: "Use it",
  instruction:
    "Compare two towns and recommend one with a qualified conclusion. Read the model once. Then cover it and use your own ideas.",
  prompts: [
    "Describe both places with a compound town term and one set of correctly ordered modifiers.",
    "Give one advantage of each place, linking them with although or while.",
    "Add a disadvantage with however or on the other hand.",
    "Weigh the factors, make a recommendation, and qualify it with despite or in spite of.",
  ],
  model: [
    ["A", "Harbor Point is an attractive old port town with excellent restaurants, while Greenfield is a quiet suburban town."],
    ["B", "Although Greenfield is quieter, it has cheaper housing and a growing job market."],
    ["A", "Harbor Point has more character. However, the daily commute would be difficult and the streets get crowded."],
    ["B", "Despite its smaller size, Greenfield offers a better quality of life, so I’d recommend it for everyday living."],
  ],
} satisfies UseItData;
