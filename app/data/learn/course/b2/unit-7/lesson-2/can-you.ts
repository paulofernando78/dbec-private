import type { CanYouData } from "../../../lesson-step-types";

export const canYou = {
  type: "can-you",
  slug: "can-you",
  label: "Your progress",
  instruction: "Do the task again without the model. Check what you can do now.",
  checks: [
    "Can you open a discussion with a negative question and invite your partner to react?",
    "Can you use tag questions with the correct auxiliary and intonation to seek agreement?",
    "Can you classify forms of communication such as pop-up ads, spam, telemarketing, and billboards?",
    "Can you conclude a debate with two formal connectors and one acknowledged counterargument?",
  ],
} satisfies CanYouData;
