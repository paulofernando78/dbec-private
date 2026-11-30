import type { CanYouData } from "../../../lesson-step-types";

export const canYou = {
  type: "can-you",
  slug: "can-you",
  label: "Your progress",
  instruction:
    "Audit the device again without the model. Check what you can do now, and give yourself one next step.",
  checks: [
    "Can you describe what a device has replaced in your routine using a perfect participle clause?",
    "Can you express your attitude precisely with guarded optimism, outright suspicion, or quiet resignation?",
    "Can you explain what a tool demands from you and what it should do instead, using instead of + -ing?",
    "Can you reject an expected benefit with Far from + -ing and still sound reasonable rather than hostile?",
  ],
} satisfies CanYouData;
