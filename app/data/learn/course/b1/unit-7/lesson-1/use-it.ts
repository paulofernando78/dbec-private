import type { UseItData } from "../../../lesson-step-types";

export const useIt = {
  type: "use-it",
  slug: "use-it",
  label: "Use it",
  instruction:
    "Describe an environmental problem in your area. Read the model once. Then cover it and use your own ideas.",
  prompts: [
    "Name one problem and what is being affected.",
    "Say what is causing it, using due to, because of, or as a result of.",
    "Say what has already happened.",
    "Add one current effect and one piece of evidence.",
  ],
  model: [
    ["A", "Our river is being polluted by industrial waste."],
    ["B", "Has anything been done about it?"],
    ["A", "A cleanup has been organised, but the water isn’t being tested regularly."],
    ["B", "The main cause is the lack of testing due to high costs."],
  ],
} satisfies UseItData;
