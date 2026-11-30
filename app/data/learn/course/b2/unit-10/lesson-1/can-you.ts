import type { CanYouData } from "../../../lesson-step-types";

export const canYou = {
  type: "can-you",
  slug: "can-you",
  label: "Your progress",
  instruction: "Do the task again without the model. Check what you can do now.",
  checks: [
    "Can you describe an annoyance with a relative-clause subject such as Something that bugs me is…?",
    "Can you add a when-clause after is to name the exact situation?",
    "Can you use drive, get, and make collocations accurately to describe the effect on you?",
    "Can you soften a complaint to a neighbor with I hate to mention this, but… and propose a solution?",
  ],
} satisfies CanYouData;
