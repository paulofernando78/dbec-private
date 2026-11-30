import type { UseItData } from "../../../lesson-step-types";

export const useIt = {
  type: "use-it",
  slug: "use-it",
  label: "Use it",
  instruction:
    "Talk about what needs fixing at home or at work. Read the model once. Then cover it and use your own ideas.",
  prompts: [
    "Name three things that need fixing.",
    "Use need + gerund and need + to be + past participle.",
    "Say what keeps happening.",
    "Prioritise the repairs and record the action for each.",
  ],
  model: [
    ["A", "The kitchen tap needs replacing, and the oven needs to be adjusted."],
    ["B", "What keeps happening?"],
    ["A", "The oven keeps burning everything, and the tap keeps dripping."],
    ["B", "The tap needs to be fixed first, because it’s wasting water."],
  ],
} satisfies UseItData;
