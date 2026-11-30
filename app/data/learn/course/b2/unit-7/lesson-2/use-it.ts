import type { UseItData } from "../../../lesson-step-types";

export const useIt = {
  type: "use-it",
  slug: "use-it",
  label: "Use it",
  instruction:
    "Debate how much responsibility online platforms should take. Read the model once. Then cover it and use your own ideas.",
  prompts: [
    "Open with a negative question about how people use their phones, then let your partner respond.",
    "Make a claim and add a tag question to invite agreement, paying attention to your intonation.",
    "Add one supporting point with furthermore or in fact, then contrast it with nevertheless or on the other hand.",
    "Conclude a two-minute debate with a recommendation, two formal connections, and one acknowledged counterargument.",
  ],
  model: [
    ["A", "Isn’t it strange how often people check their phones during a conversation?"],
    ["B", "It is distracting, isn’t it? On the other hand, phones help us stay connected."],
    ["A", "Don’t you think platforms should take more responsibility, though?"],
    ["B", "Yes. Clearer standards would help; therefore, users could make better-informed choices."],
  ],
} satisfies UseItData;
