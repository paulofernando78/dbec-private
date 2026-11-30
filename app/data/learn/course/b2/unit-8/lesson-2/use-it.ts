import type { UseItData } from "../../../lesson-step-types";

export const useIt = {
  type: "use-it",
  slug: "use-it",
  label: "Use it",
  instruction:
    "Propose a solution to a practical problem at your school or workplace. Read the model once. Then cover it and use your own ideas.",
  prompts: [
    "Describe one practical problem in a single sentence, using analyze the situation.",
    "Propose two ways forward, using explore alternatives and find a solution.",
    "Add a which clause that explains the consequence of your preferred solution.",
    "Recommend one solution to your partner, evaluate its likely result, and agree on a pilot.",
  ],
  model: [
    ["A", "Our office recycles paper but throws away hundreds of plastic cups, so we need to analyze the situation properly."],
    ["B", "Could we explore alternatives, like a deposit scheme, which would make people return the cups?"],
    ["A", "That could work. A deposit scheme would cut waste, which would also lower our cleaning costs."],
    ["B", "Let’s recommend a two-month pilot, which will show whether the scheme changes behavior."],
  ],
} satisfies UseItData;
