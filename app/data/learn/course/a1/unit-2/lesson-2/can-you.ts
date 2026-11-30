import type { CanYouData } from "../../../lesson-step-types";

export const canYou = {
  type: "can-you",
  slug: "can-you",
  label: "Your progress",
  instruction:
    "Ask for and give locations again without reading. Check what you can do now.",
  checks: [
    "Can you ask where an object is?",
    "Can you answer with in, on, under, and next to?",
    "Can you ask about more than one object?",
  ],
} satisfies CanYouData;
