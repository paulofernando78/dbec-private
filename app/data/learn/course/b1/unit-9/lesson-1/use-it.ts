import type { UseItData } from "../../../lesson-step-types";

export const useIt = {
  type: "use-it",
  slug: "use-it",
  label: "Use it",
  instruction:
    "Arrange services you need this month. Read the model once. Then cover it and use your own ideas.",
  prompts: [
    "Name three things you need to get done.",
    "Use get or have + object + past participle.",
    "Say who does each service and when.",
    "Record the three services, the person, and the time.",
  ],
  model: [
    ["A", "I’m having my car serviced on Friday."],
    ["B", "Who’s doing it?"],
    ["A", "The garage near my office. I’m also getting my hair cut on Saturday."],
    ["B", "And I need to have my windows cleaned before the weekend."],
  ],
} satisfies UseItData;
