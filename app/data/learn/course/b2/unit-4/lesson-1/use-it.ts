import type { UseItData } from "../../../lesson-step-types";

export const useIt = {
  type: "use-it",
  slug: "use-it",
  label: "Use it",
  instruction:
    "Create a four-part plan for managing your energy through the day. Read the model once. Then cover it and use your own ideas.",
  prompts: [
    "Describe your morning with two reduced time clauses.",
    "Explain when your energy drops and what you usually do about it, using a phrasal verb.",
    "Give your partner advice with a full time clause using whenever or as soon as.",
    "Present your plan: routine, warning sign, action, and expected effect.",
  ],
  model: [
    ["A", "After having breakfast, I head to work, but I usually doze off at my desk around three."],
    ["B", "Whenever I feel sleepy, I race off for a short walk, and that helps me perk up."],
    ["A", "I’ve started a five-minute nap right after lunch, so I can concentrate until the end of the day."],
    ["B", "Good. If you chill out in the evening and turn in before eleven, you probably won’t burn out."],
  ],
} satisfies UseItData;
