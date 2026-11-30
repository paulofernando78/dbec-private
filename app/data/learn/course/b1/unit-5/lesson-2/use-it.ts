import type { UseItData } from "../../../lesson-step-types";

export const useIt = {
  type: "use-it",
  slug: "use-it",
  label: "Use it",
  instruction:
    "Prepare advice for a visitor to your country. Read the model once. Then cover it and use your own ideas.",
  prompts: [
    "Say one custom that is always expected.",
    "Say one thing visitors aren’t supposed to do.",
    "Say what visitors are expected to ask first.",
    "Record four points: expectations and possible conditions.",
  ],
  model: [
    ["A", "When you visit someone, it’s the custom to bring a small gift."],
    ["B", "Are you supposed to arrive early?"],
    ["A", "No, you aren’t supposed to arrive too early."],
    ["B", "And if I want to bring a friend, should I ask first?"],
  ],
} satisfies UseItData;
