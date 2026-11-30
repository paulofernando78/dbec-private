import type { CanYouData } from "../../../lesson-step-types";

export const canYou = {
  type: "can-you",
  slug: "can-you",
  label: "Your progress",
  instruction:
    "Arrange the services again without the model. Check what you can do now.",
  checks: [
    "Can you say that someone else does a service with get/have + object + past participle?",
    "Can you ask where you can have something done?",
    "Can you arrange three services and say who does each one?",
    "Can you say when each service will happen?",
  ],
} satisfies CanYouData;
