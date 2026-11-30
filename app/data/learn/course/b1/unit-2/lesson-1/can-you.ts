import type { CanYouData } from "../../../lesson-step-types";

export const canYou = {
  type: "can-you",
  slug: "can-you",
  label: "Your progress",
  instruction:
    "Have the conversation again without the model. Check what you can do now.",
  checks: [
    "Can you use a gerund phrase as the subject of a sentence?",
    "Can you say what you would be good at with a gerund after a preposition?",
    "Can you say what you would enjoy doing?",
    "Can you rank three job features and justify your ranking?",
  ],
} satisfies CanYouData;
