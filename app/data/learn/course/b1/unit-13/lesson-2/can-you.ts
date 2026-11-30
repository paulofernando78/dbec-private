import type { CanYouData } from "../../../lesson-step-types";

export const canYou = {
  type: "can-you",
  slug: "can-you",
  label: "Your progress",
  instruction:
    "Discuss the situation again without the model. Check what you can do now.",
  checks: [
    "Can you criticise a past action with should or shouldn’t have?",
    "Can you suggest a possible alternative with could have?",
    "Can you say what you would have done differently?",
    "Can you give two criticisms and two alternative actions?",
  ],
} satisfies CanYouData;
