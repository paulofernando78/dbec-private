import type { CanYouData } from "../../../lesson-step-types";

export const canYou = {
  type: "can-you",
  slug: "can-you",
  label: "Your progress",
  instruction: "Do the task again without the model. Check what you can do now.",
  checks: [
    "Can you describe a travel mishap and identify the past decision that caused it?",
    "Can you link a past cause to a present result with a mixed conditional?",
    "Can you describe personal change with compound adjectives such as self-reliant and culturally aware?",
    "Can you recommend an itinerary with compounds such as well-planned and open-ended, and evaluate one alternative?",
  ],
} satisfies CanYouData;
