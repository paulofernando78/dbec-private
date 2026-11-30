import type { UseItData } from "../../../lesson-step-types";

export const useIt = {
  type: "use-it",
  slug: "use-it",
  label: "Use it",
  instruction:
    "Compare customs in two places you know and take a stance on conformity. Read the model once. Then cover it and use your own ideas.",
  prompts: [
    "Describe one custom in your country and one in another place, using while.",
    "Add a second contrast with unlike or in contrast to followed by a noun phrase.",
    "Name one exception to a general statement, using except for or except that.",
    "Say whether you conform to the group or stand up for your own ideas, and name one custom you would question.",
  ],
  model: [
    ["A", "While colleagues here discuss problems openly, people in my last company waited for the manager to speak first."],
    ["B", "In contrast to that, my previous team was very informal, except that meetings always started on time."],
    ["A", "I try to fit in without simply following the crowd, because some customs deserve to be questioned."],
    ["B", "Agreed. You can respect a culture and still make waves when something needs improving."],
  ],
} satisfies UseItData;
