import type { UseItData } from "../../../lesson-step-types";

export const useIt = {
  type: "use-it",
  slug: "use-it",
  label: "Use it",
  instruction:
    "Describe how technology is changing your workplace or school. Read the model once. Then cover it and use your own ideas.",
  prompts: [
    "Name two changes that are being made right now, using the passive present continuous.",
    "Describe one change that has already been completed, using the passive present perfect.",
    "Predict two developments for the next five years with will be and be going to be.",
    "Give a one-minute technology forecast with three passive developments and one implication for people, using technology terms from the lesson.",
  ],
  model: [
    ["A", "More meetings are being recorded in my company, and cloud access has been expanded."],
    ["B", "The same is happening here. Routine tasks are going to be automated next year."],
    ["A", "Will personal data be protected, though?"],
    ["B", "The company says stronger security controls will be introduced next month, provided that users are trained."],
  ],
} satisfies UseItData;
