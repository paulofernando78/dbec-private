import type { UseItData } from "../../../lesson-step-types";

export const useIt = {
  type: "use-it",
  slug: "use-it",
  label: "Use it",
  instruction:
    "Talk about the behaviors you appreciate and the ones you can’t stand. Read the model once. Then cover it and use your own ideas.",
  prompts: [
    "Describe two behaviors you appreciate.",
    "Describe two behaviors you can’t stand.",
    "Ask your partner about a behavior they don’t mind.",
    "Find one reaction you share and record it.",
  ],
  model: [
    ["A", "I like it when my roommate cleans the kitchen without asking."],
    ["B", "I don’t mind it when friends answer messages during dinner."],
    ["A", "I can’t stand it when people interrupt me."],
    ["B", "Me neither. It bothers me when someone talks over me."],
  ],
} satisfies UseItData;
