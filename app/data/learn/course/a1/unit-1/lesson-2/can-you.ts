import type { CanYouData } from "../../../lesson-step-types";

export const canYou = {
  type: "can-you",
  slug: "can-you",
  label: "Your progress",
  instruction:
    "Exchange contact information again without the model. Check what you can do now.",
  checks: [
    "Can you ask for someone’s phone number?",
    "Can you give your email address?",
    "Can you end a conversation politely?",
  ],
} satisfies CanYouData;
