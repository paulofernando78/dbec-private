import type { CanYouData } from "../../../lesson-step-types";

export const canYou = {
  type: "can-you",
  slug: "can-you",
  label: "Your progress",
  instruction:
    "Make the predictions again without the model. Check what you can do now.",
  checks: [
    "Can you make a prediction with will and won’t?",
    "Can you describe an activity in progress at a future time with will be + -ing?",
    "Can you say what will have happened by a future point?",
    "Can you rank three predictions by probability and justify your ranking?",
  ],
} satisfies CanYouData;
