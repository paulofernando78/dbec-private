import type { UseItData } from "../../../lesson-step-types";

export const useIt = {
  type: "use-it",
  slug: "use-it",
  label: "Use it",
  instruction:
    "Solve a workload problem with your partner. Read the model once. Then cover it and use your own ideas.",
  prompts: [
    "Describe the problem in one sentence.",
    "Suggest three solutions with different structures.",
    "Reject two options and give a reason.",
    "Choose the best solution, record why it works, and note the two rejected options.",
  ],
  model: [
    ["A", "I can’t keep up with all these requests."],
    ["B", "Why don’t we cut down on unnecessary meetings?"],
    ["A", "That helps, but we still need to look into hiring temporary staff."],
    ["B", "What about asking the other team to take part in the review?"],
  ],
} satisfies UseItData;
