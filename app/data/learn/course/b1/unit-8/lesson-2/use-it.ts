import type { UseItData } from "../../../lesson-step-types";

export const useIt = {
  type: "use-it",
  slug: "use-it",
  label: "Use it",
  instruction:
    "Explain how you learn best. Read the model once. Then cover it and use your own ideas.",
  prompts: [
    "Name one skill you want to improve.",
    "Say how you learn it, using by + gerund.",
    "Add two more strategies and explain how each one works.",
    "Explain which strategy works best and why.",
  ],
  model: [
    ["A", "I’m improving my pronunciation by watching films and repeating short scenes."],
    ["B", "How do you remember new vocabulary?"],
    ["A", "By writing sentences and reviewing them every few days."],
    ["B", "I learn best by explaining grammar to someone else."],
  ],
} satisfies UseItData;
