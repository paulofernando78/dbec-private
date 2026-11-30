import type { UseItData } from "../../../lesson-step-types";

export const useIt = {
  type: "use-it",
  slug: "use-it",
  label: "Use it",
  instruction:
    "Recommend changes in your city. Read the model once. Then cover it and use your own ideas.",
  prompts: [
    "Name one problem in your area.",
    "Recommend a change with should be or must be.",
    "Add a rule about permission with be allowed or be required.",
    "Agree on three recommendations, rank them by necessity, and justify the order.",
  ],
  model: [
    ["A", "Clubs should be required to install soundproof walls."],
    ["B", "That sounds reasonable, but the city should help small businesses pay for them."],
    ["A", "More bike lanes must be built in the centre."],
    ["B", "And children ought to be required to wear helmets."],
  ],
} satisfies UseItData;
