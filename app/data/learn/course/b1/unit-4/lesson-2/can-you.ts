import type { CanYouData } from "../../../lesson-step-types";

export const canYou = {
  type: "can-you",
  slug: "can-you",
  label: "Your progress",
  instruction:
    "Tell the story again without the model. Check what you can do now.",
  checks: [
    "Can you use the past perfect for the event that happened first?",
    "Can you make the order of events clear with before and by the time?",
    "Can you explain a past reason with because + past perfect?",
    "Can you tell a four-event story in the correct order?",
  ],
} satisfies CanYouData;
