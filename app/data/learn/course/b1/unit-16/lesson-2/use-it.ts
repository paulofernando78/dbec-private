import type { UseItData } from "../../../lesson-step-types";

export const useIt = {
  type: "use-it",
  slug: "use-it",
  label: "Use it",
  instruction:
    "Plan three goals and when you will have achieved them. Read the model once. Then cover it and use your own ideas.",
  prompts: [
    "Name three goals for the next five years.",
    "Say what you will have achieved by a specific time.",
    "Add what you would like to have done and one activity that will be in progress.",
    "Create a timeline and explain your first step.",
  ],
  model: [
    ["A", "By this time next year, I’ll have completed my certification."],
    ["B", "What would you like to have achieved in five years?"],
    ["A", "I’d like to have started a nonprofit and run a marathon."],
    ["B", "By next spring, I’ll be running my first long-distance race."],
  ],
} satisfies UseItData;
