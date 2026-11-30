import type { CanYouData } from "../../../lesson-step-types";

export const canYou = {
  type: "can-you",
  slug: "can-you",
  label: "Your progress",
  instruction:
    "Explain the process again without the model. Check what you can do now.",
  checks: [
    "Can you describe each stage in the passive?",
    "Can you use have to be and might be for necessity and possibility?",
    "Can you order a process with first, next, after, and finally?",
    "Can you explain a six-stage process so another pair can reconstruct it?",
  ],
} satisfies CanYouData;
