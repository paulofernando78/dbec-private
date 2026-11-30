import type { UseItData } from "../../../lesson-step-types";

export const useIt = {
  type: "use-it",
  slug: "use-it",
  label: "Use it",
  instruction:
    "Present a news update about a developing story. Read the model once. Then cover it and use your own ideas.",
  prompts: [
    "Give one recent development with the present perfect, without mentioning a finished time.",
    "Add the specific detail with the simple past and a clear time reference.",
    "Ask your partner for the latest update on a different story, using the present perfect.",
    "Present a sourced thirty-second news summary that separates finished events from developments that matter now, naming the type of event.",
  ],
  model: [
    ["A", "A severe storm has caused flooding across the region."],
    ["B", "When did it reach the coast?"],
    ["A", "Late last night, and rescue teams started working before dawn."],
    ["B", "Have they reported any casualties? Officials said this morning that everyone had been contacted."],
  ],
} satisfies UseItData;
