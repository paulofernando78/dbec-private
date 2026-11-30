import type { CanYouData } from "../../../lesson-step-types";

export const canYou = {
  type: "can-you",
  slug: "can-you",
  label: "Your progress",
  instruction:
    "Have the discussion again without the model. Check what you can do now.",
  checks: [
    "Can you add a negative tag to a positive statement?",
    "Can you add a positive tag to a negative statement?",
    "Can you use tags with there, it, and modal verbs?",
    "Can you invite agreement and respond to a challenge?",
  ],
} satisfies CanYouData;
