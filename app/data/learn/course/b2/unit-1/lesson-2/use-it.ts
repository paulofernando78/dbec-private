import type { UseItData } from "../../../lesson-step-types";

export const useIt = {
  type: "use-it",
  slug: "use-it",
  label: "Use it",
  instruction:
    "Compare two family arrangements and state their advantages and disadvantages. Read the model once. Then cover it and use your own ideas.",
  prompts: [
    "Describe the family you grew up in using at least two family terms.",
    "State one advantage and one disadvantage with a noun clause after be.",
    "Compare your family with another using one similarity and one difference.",
    "Rank the advantages and reach a conclusion about which arrangement suits people best.",
  ],
  model: [
    ["A", "I grew up in a nuclear family. The advantage of having fewer people at home is that it was quiet."],
    ["B", "Mine was an extended family. The trouble with sharing a small flat was that we had very little privacy."],
    ["A", "One similarity is that both families valued independence."],
    ["B", "And one difference is that my cousins were always around to help, which made life easier."],
  ],
} satisfies UseItData;
