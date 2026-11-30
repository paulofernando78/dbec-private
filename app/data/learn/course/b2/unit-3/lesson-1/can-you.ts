import type { CanYouData } from "../../../lesson-step-types";

export const canYou = {
  type: "can-you",
  slug: "can-you",
  label: "Your progress",
  instruction: "Do the task again without the model. Check what you can do now.",
  checks: [
    "Can you identify a city feature with a defining clause using that, which, where, or when?",
    "Can you add optional information with a non-defining clause and the correct commas?",
    "Can you respond politely to a different opinion before stating your own priority?",
    "Can you present one destination with three relevant features and one reservation?",
  ],
} satisfies CanYouData;
