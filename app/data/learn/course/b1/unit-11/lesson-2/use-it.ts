import type { UseItData } from "../../../lesson-step-types";

export const useIt = {
  type: "use-it",
  slug: "use-it",
  label: "Use it",
  instruction:
    "Talk about a decision you regret. Read the model once. Then cover it and use your own ideas.",
  prompts: [
    "Describe a decision you regret.",
    "Say what you should or shouldn’t have done.",
    "Describe the alternative with if + past perfect.",
    "Say what would have happened as a result.",
  ],
  model: [
    ["A", "I should have done an internship while I was at university."],
    ["B", "What would have changed?"],
    ["A", "If I’d had more experience, I could have found a job sooner."],
    ["B", "I wish I had asked my professors for advice."],
  ],
} satisfies UseItData;
