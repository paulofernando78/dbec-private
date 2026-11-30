import type { CanYouData } from "../../../lesson-step-types";

export const canYou = {
  type: "can-you",
  slug: "can-you",
  label: "Your progress",
  instruction:
    "Have the conversation again without the model. Check what you can do now.",
  checks: [
    "Can you greet someone and say your name?",
    "Can you ask someone their name?",
    "Can you introduce a classmate to another person?",
  ],
} satisfies CanYouData;
