import type { CanYouData } from "../../../lesson-step-types";

export const canYou = {
  type: "can-you",
  slug: "can-you",
  label: "Your progress",
  instruction:
    "Tell the timeline again without the model. Check what you can do now.",
  checks: [
    "Can you connect two past events with before, after, once, and as soon as?",
    "Can you use until and by the time to mark a change?",
    "Can you use the past perfect for the earlier event?",
    "Can you present four milestones in the correct order?",
  ],
} satisfies CanYouData;
