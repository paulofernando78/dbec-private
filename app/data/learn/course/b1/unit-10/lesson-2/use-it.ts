import type { UseItData } from "../../../lesson-step-types";

export const useIt = {
  type: "use-it",
  slug: "use-it",
  label: "Use it",
  instruction:
    "Make predictions about life in the future. Read the model once. Then cover it and use your own ideas.",
  prompts: [
    "Make one prediction with will.",
    "Make one prediction with the future continuous.",
    "Make one prediction with the future perfect.",
    "Rank the three predictions by probability and justify your order.",
  ],
  model: [
    ["A", "People will use cleaner energy in the next twenty years."],
    ["B", "Will they be living on Mars?"],
    ["A", "Probably not, but scientists will be working there."],
    ["B", "By 2050, they may have built a small research center."],
  ],
} satisfies UseItData;
