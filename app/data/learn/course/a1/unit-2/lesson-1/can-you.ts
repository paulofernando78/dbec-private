import type { CanYouData } from "../../../lesson-step-types";

export const canYou = {
  type: "can-you",
  slug: "can-you",
  label: "Your progress",
  instruction:
    "Identify objects again without reading. Check what you can do now.",
  checks: [
    "Can you ask what an object is?",
    "Can you say what one or more objects are?",
    "Can you say where an object is?",
  ],
} satisfies CanYouData;
