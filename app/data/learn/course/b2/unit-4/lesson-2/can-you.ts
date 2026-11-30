import type { CanYouData } from "../../../lesson-step-types";

export const canYou = {
  type: "can-you",
  slug: "can-you",
  label: "Your progress",
  instruction: "Do the task again without the model. Check what you can do now.",
  checks: [
    "Can you use even if to show that a condition does not change the result?",
    "Can you explain a cause with considering that?",
    "Can you distinguish as long as, unless, only if, and just in case?",
    "Can you present a sleep plan that connects a cause, a condition, and a likely result?",
  ],
} satisfies CanYouData;
