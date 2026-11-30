import type { UseItData } from "../../../lesson-step-types";

export const useIt = {
  type: "use-it",
  slug: "use-it",
  label: "Use it",
  instruction:
    "Prepare a short values statement about your life and choices. Read the model once. Then cover it and use your own ideas.",
  prompts: [
    "Name two values you hold, using the noun and adjective forms correctly, as in honesty and honest.",
    "Express one present wish about your confidence, skills, or free time with I wish plus the simple past.",
    "Describe one past regret with I wish I’d or if only I’d, and say what you missed.",
    "Explain how that missed choice could have changed you, then state the principle you follow now.",
  ],
  model: [
    ["A", "I value honesty and kindness, but I wish I had more confidence at work."],
    ["B", "I understand. I wish I’d applied for a role abroad when I was younger."],
    ["A", "If you’d gone, you could have become more independent, but you might have missed your family."],
    ["B", "Probably. If only I’d taken that chance, though I’d still value compassion above ambition."],
  ],
} satisfies UseItData;
