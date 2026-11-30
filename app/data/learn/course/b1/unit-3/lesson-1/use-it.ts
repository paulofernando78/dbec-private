import type { UseItData } from "../../../lesson-step-types";

export const useIt = {
  type: "use-it",
  slug: "use-it",
  label: "Use it",
  instruction:
    "Ask for two favors and agree on the conditions. Read the model once. Then cover it and use your own ideas.",
  prompts: [
    "Ask your partner for a small favor with Can I…? or Could you…?",
    "Ask for a bigger favor more formally with Would you mind…?",
    "Accept the favor and add one condition.",
    "Record both favors and the conditions you agreed.",
  ],
  model: [
    ["A", "Can I borrow your bike this afternoon?"],
    ["B", "Sure, as long as you bring it back before dark."],
    ["A", "Thanks. Would you mind helping me move some boxes on Saturday?"],
    ["B", "Not at all, but I’d need to finish work first."],
  ],
} satisfies UseItData;
