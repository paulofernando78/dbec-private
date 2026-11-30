import type { CanYouData } from "../../../lesson-step-types";

export const canYou = {
  type: "can-you",
  slug: "can-you",
  label: "Your progress",
  instruction:
    "Explain the event again without the model. Check what you can do now.",
  checks: [
    "Can you give a strong explanation with must have?",
    "Can you give a possible explanation with may, might, or could have?",
    "Can you reject an explanation with can’t have or couldn’t have?",
    "Can you rank three explanations by certainty?",
  ],
} satisfies CanYouData;
