import type { CanYouData } from "../../../lesson-step-types";

export const canYou = {
  type: "can-you",
  slug: "can-you",
  label: "Your progress",
  instruction: "Do the task again without the model. Check what you can do now.",
  checks: [
    "Can you comment on social behavior with it plus be plus an adjective and an infinitive?",
    "Can you express the same judgment with a gerund phrase as the subject?",
    "Can you use it is considered and it is customary for to describe social norms?",
    "Can you act out two contrasting networking scenarios and choose the most effective opening and follow-up?",
  ],
} satisfies CanYouData;
