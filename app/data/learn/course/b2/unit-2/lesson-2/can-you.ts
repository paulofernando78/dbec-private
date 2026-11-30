import type { CanYouData } from "../../../lesson-step-types";

export const canYou = {
  type: "can-you",
  slug: "can-you",
  label: "Your progress",
  instruction: "Do the task again without the model. Check what you can do now.",
  checks: [
    "Can you use must have to show a strong conclusion about a past event?",
    "Can you offer possible explanations with may have, might have, and could have?",
    "Can you rule out an explanation with can’t have or couldn’t have?",
    "Can you rank explanations by certainty and say which evidence is still missing?",
  ],
} satisfies CanYouData;
