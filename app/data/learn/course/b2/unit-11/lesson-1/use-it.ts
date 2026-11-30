import type { UseItData } from "../../../lesson-step-types";

export const useIt = {
  type: "use-it",
  slug: "use-it",
  label: "Use it",
  instruction:
    "Hold a short ethics conversation about a difficult choice. Read the model once. Then cover it and use your own ideas.",
  prompts: [
    "Describe a small ethical dilemma, such as finding something valuable, in two sentences.",
    "Say what you would do, using even if to name one condition that would not change your decision.",
    "Add an exception with unless or a necessary condition with only if, and give your reason.",
    "Compare your decision with your partner’s, then agree on the principle that should guide both cases.",
  ],
  model: [
    ["A", "I found a phone in a taxi last week. What would you do if you found something like that?"],
    ["B", "I’d hand it in at the station, even if I were late for work."],
    ["A", "I’d do the same, unless there were no staff on duty. Then I’d call the last number on the phone."],
    ["B", "That seems fair. I’d accept a reward only if the owner offered one, and I’d never ask for it."],
  ],
} satisfies UseItData;
