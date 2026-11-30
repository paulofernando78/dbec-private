import type { CanYouData } from "../../../lesson-step-types";

export const canYou = {
  type: "can-you",
  slug: "can-you",
  label: "Your progress",
  instruction: "Do the task again without the model. Check what you can do now.",
  checks: [
    "Can you classify a place with a compound term such as port town or resort town?",
    "Can you put several modifiers before a noun in the usual order?",
    "Can you connect contrasting ideas with although, however, despite, and on the other hand?",
    "Can you weigh two places and give a qualified recommendation?",
  ],
} satisfies CanYouData;
