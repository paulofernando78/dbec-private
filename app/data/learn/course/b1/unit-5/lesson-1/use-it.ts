import type { UseItData } from "../../../lesson-step-types";

export const useIt = {
  type: "use-it",
  slug: "use-it",
  label: "Use it",
  instruction:
    "Talk about what you would enjoy and worry about abroad. Read the model once. Then cover it and use your own ideas.",
  prompts: [
    "Say one thing you would be excited about.",
    "Say one thing you would be worried about.",
    "Say who or what you would miss the most.",
    "Record two benefits and two challenges for your profile.",
  ],
  model: [
    ["A", "Something I’d be excited about is learning a new language."],
    ["B", "One thing I’d be worried about is making mistakes."],
    ["A", "The people I’d miss the most are my friends."],
    ["B", "Trying new foods is something I’d enjoy, but being far from home might make me insecure."],
  ],
} satisfies UseItData;
