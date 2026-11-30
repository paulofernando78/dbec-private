import type { UseItData } from "../../../lesson-step-types";

export const useIt = {
  type: "use-it",
  slug: "use-it",
  label: "Use it",
  instruction:
    "Choose a course or a way of studying with your partner. Read the model once. Then cover it and use your own ideas.",
  prompts: [
    "Say which option you would rather take.",
    "Give one reason for your preference.",
    "Ask your partner a would you rather…? question.",
    "Compare your preferences and agree on one decision.",
  ],
  model: [
    ["A", "Would you rather take an online course or a traditional one?"],
    ["B", "I’d rather take an online course, because I work full time."],
    ["A", "I’d prefer a traditional course. I concentrate better in a classroom."],
    ["B", "Then let’s choose the online course with one weekly class."],
  ],
} satisfies UseItData;
