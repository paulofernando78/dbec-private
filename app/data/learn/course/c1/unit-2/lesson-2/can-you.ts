import type { CanYouData } from "../../../lesson-step-types";

export const canYou = {
  type: "can-you",
  slug: "can-you",
  label: "Your progress",
  instruction:
    "Run the debrief again without the model. Check what you can do now, and give yourself one next step.",
  checks: [
    "Can you describe someone’s appearance and posture with four precise adjectives?",
    "Can you use a what-cleft to name what really shaped your impression?",
    "Can you correct an assumption with What struck me wasn’t … but …?",
    "Can you explain how presentation can create distance even when it looks competent?",
  ],
} satisfies CanYouData;
