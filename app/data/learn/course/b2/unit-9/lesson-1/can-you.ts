import type { CanYouData } from "../../../lesson-step-types";

export const canYou = {
  type: "can-you",
  slug: "can-you",
  label: "Your progress",
  instruction: "Do the task again without the model. Check what you can do now.",
  checks: [
    "Can you contrast two customs in one sentence with while?",
    "Can you use unlike or in contrast to before a noun phrase rather than a clause?",
    "Can you state an exception accurately with except for and except that?",
    "Can you explain whether you conform to a group or make waves, with one example?",
  ],
} satisfies CanYouData;
