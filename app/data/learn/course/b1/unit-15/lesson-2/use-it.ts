import type { UseItData } from "../../../lesson-step-types";

export const useIt = {
  type: "use-it",
  slug: "use-it",
  label: "Use it",
  instruction:
    "Discuss a community issue with your partner. Read the model once. Then cover it and use your own ideas.",
  prompts: [
    "State one claim about a community issue.",
    "Add a tag question to invite agreement.",
    "Respond with a tag question of your own.",
    "Record the claim, the expected agreement, and one challenge.",
  ],
  model: [
    ["A", "Noise pollution has become a serious problem, hasn’t it?"],
    ["B", "It has. There aren’t enough regulations, are there?"],
    ["A", "The city should limit late-night construction, shouldn’t it?"],
    ["B", "Yes, but street crime is a more urgent issue, isn’t it?"],
  ],
} satisfies UseItData;
