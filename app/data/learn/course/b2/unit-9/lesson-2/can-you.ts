import type { CanYouData } from "../../../lesson-step-types";

export const canYou = {
  type: "can-you",
  slug: "can-you",
  label: "Your progress",
  instruction: "Do the task again without the model. Check what you can do now.",
  checks: [
    "Can you describe a past habit with used to and a repeated action with would?",
    "Can you keep used to with stative verbs such as be, have, and know?",
    "Can you form negatives and questions with didn’t use to and did you use to?",
    "Can you give practical advice for adapting to change with keep and stay expressions?",
  ],
} satisfies CanYouData;
