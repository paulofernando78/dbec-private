import type { UseItData } from "../../../lesson-step-types";

export const useIt = {
  type: "use-it",
  slug: "use-it",
  label: "Use it",
  instruction:
    "Talk about how your habits changed after a big move or life change. Read the model once. Then cover it and use your own ideas.",
  prompts: [
    "Describe two things you used to do before a big change in your life.",
    "Add one repeated past action with would, and check that the verb is not a stative verb.",
    "Explain how you kept in touch, kept up with events, or kept things in perspective.",
    "Give your partner two practical tips for adapting to a new place, using keep or stay expressions.",
  ],
  model: [
    ["A", "I used to live ten minutes from my office, and I would walk home for lunch every day."],
    ["B", "I didn’t use to enjoy my commute, but moving closer made me much calmer."],
    ["A", "How did you stay connected with your old colleagues after you moved?"],
    ["B", "We keep in touch online, and keeping things in perspective stops me from worrying about the distance."],
  ],
} satisfies UseItData;
