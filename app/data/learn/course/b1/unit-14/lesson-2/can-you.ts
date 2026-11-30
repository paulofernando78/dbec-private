import type { CanYouData } from "../../../lesson-step-types";

export const canYou = {
  type: "can-you",
  slug: "can-you",
  label: "Your progress",
  instruction:
    "Describe the jobs again without the model. Check what you can do now.",
  checks: [
    "Can you define a job with who, that, or which?",
    "Can you add extra information with a non-defining clause?",
    "Can you use where for a place and whose for possession?",
    "Can you produce four job definitions with different patterns?",
  ],
} satisfies CanYouData;
