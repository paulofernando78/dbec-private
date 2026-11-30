import type { UseItData } from "../../../lesson-step-types";

export const useIt = {
  type: "use-it",
  slug: "use-it",
  label: "Use it",
  instruction:
    "Report a conversation you heard at work or at school. Read the model once. Then cover it and use your own ideas.",
  prompts: [
    "Report one statement a colleague made, backshifting the tense and changing the pronoun.",
    "Report a yes/no question you asked, using if or whether and statement word order.",
    "Report one piece of advice or a command with the correct reporting verb and infinitive pattern.",
    "Report the whole exchange so that confirmed information, rumor, warning, and promise are clearly separated.",
  ],
  model: [
    ["A", "What did the manager say about the training day?"],
    ["B", "She said that the date had changed and explained that the venue was already full."],
    ["A", "Did she tell you what we should prepare?"],
    ["B", "She asked us to bring our laptops and advised us not to book travel yet."],
  ],
} satisfies UseItData;
