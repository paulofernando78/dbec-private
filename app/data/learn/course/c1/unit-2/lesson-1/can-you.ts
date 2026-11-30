import type { CanYouData } from "../../../lesson-step-types";

export const canYou = {
  type: "can-you",
  slug: "can-you",
  label: "Your progress",
  instruction:
    "Plan the outfit again without the model. Check what you can do now, and give yourself one next step.",
  checks: [
    "Can you describe your own style using tend to, invest in, and at least two adjectives for clothing?",
    "Can you explain why choosing not to follow fashion is still a statement about identity?",
    "Can you accept a trend on condition, using provided that or as long as?",
    "Can you compare two options with would rather … than … and justify your preference?",
  ],
} satisfies CanYouData;
