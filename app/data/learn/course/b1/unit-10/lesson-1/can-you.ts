import type { CanYouData } from "../../../lesson-step-types";

export const canYou = {
  type: "can-you",
  slug: "can-you",
  label: "Your progress",
  instruction:
    "Present the timeline again without the model. Check what you can do now.",
  checks: [
    "Can you place an event with during, in, or over 40 years ago?",
    "Can you say how long something lasted with for and from … to …?",
    "Can you connect a past point to now with since?",
    "Can you present a four-stage timeline in order?",
  ],
} satisfies CanYouData;
