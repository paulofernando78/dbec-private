import type { UseItData } from "../../../lesson-step-types";

export const useIt = {
  type: "use-it",
  slug: "use-it",
  label: "Use it",
  instruction:
    "Propose a plan for a local problem. Read the model once. Then cover it and use your own ideas.",
  prompts: [
    "Name the problem and one way to address it.",
    "Add another way, using another way or the best way.",
    "Say what the first step would be.",
    "Agree on three steps and justify your first priority.",
  ],
  model: [
    ["A", "One way to reduce waste is to repair more products."],
    ["B", "Another way is to get local shops to stop using plastic bags."],
    ["A", "The best way to start is to involve schools."],
    ["B", "I agree, because children can change what their families do."],
  ],
} satisfies UseItData;
