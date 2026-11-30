import type { CanYouData } from "../../../lesson-step-types";

export const canYou = {
  type: "can-you",
  slug: "can-you",
  label: "Your progress",
  instruction: "Do the task again without the model. Check what you can do now.",
  checks: [
    "Can you describe ongoing changes with the passive present continuous?",
    "Can you describe recently completed changes with the passive present perfect?",
    "Can you make predictions with will be and be going to be plus a past participle?",
    "Can you give a technology forecast with three passive developments, one implication for people, and precise terms such as automation and data privacy?",
  ],
} satisfies CanYouData;
