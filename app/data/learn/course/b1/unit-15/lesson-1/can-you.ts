import type { CanYouData } from "../../../lesson-step-types";

export const canYou = {
  type: "can-you",
  slug: "can-you",
  label: "Your progress",
  instruction:
    "Present the recommendations again without the model. Check what you can do now.",
  checks: [
    "Can you make a recommendation with should be + past participle?",
    "Can you use must be and has to be for necessity?",
    "Can you talk about permission with be allowed to?",
    "Can you agree on three recommendations and rank them by necessity?",
  ],
} satisfies CanYouData;
