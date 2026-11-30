import type { CanYouData } from "../../../lesson-step-types";

export const canYou = {
  type: "can-you",
  slug: "can-you",
  label: "Your progress",
  instruction:
    "Present the timeline again without the model. Check what you can do now.",
  checks: [
    "Can you say what you will have done by a future point?",
    "Can you describe an activity in progress at a future time with will be + verb-ing?",
    "Can you ask about future achievements and describe a goal with hope or would like?",
    "Can you present three goals with completion dates?",
  ],
} satisfies CanYouData;
