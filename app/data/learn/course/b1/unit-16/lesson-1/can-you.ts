import type { CanYouData } from "../../../lesson-step-types";

export const canYou = {
  type: "can-you",
  slug: "can-you",
  label: "Your progress",
  instruction:
    "Present the profile again without the model. Check what you can do now.",
  checks: [
    "Can you name an accomplishment with a gerund phrase as the subject?",
    "Can you describe what an experience taught you?",
    "Can you use managed to, was able to, and have managed to?",
    "Can you present three achievements and explain why one matters most to you?",
  ],
} satisfies CanYouData;
