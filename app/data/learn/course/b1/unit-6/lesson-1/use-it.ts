import type { UseItData } from "../../../lesson-step-types";

export const useIt = {
  type: "use-it",
  slug: "use-it",
  label: "Use it",
  instruction:
    "Report problems with things you own. Read the model once. Then cover it and use your own ideas.",
  prompts: [
    "Describe two damaged parts with past participle adjectives.",
    "Name two problems with nouns such as a tear, a dent, or a leak.",
    "Say where each problem is.",
    "Complete a fault report with four problems and their locations.",
  ],
  model: [
    ["A", "The screen on my laptop is cracked, and two keys are missing."],
    ["B", "Is there a dent in the case?"],
    ["A", "Yes, there’s a small dent near the corner."],
    ["B", "And the charger is bent, so the battery isn’t charging."],
  ],
} satisfies UseItData;
