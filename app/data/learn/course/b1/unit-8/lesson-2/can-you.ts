import type { CanYouData } from "../../../lesson-step-types";

export const canYou = {
  type: "can-you",
  slug: "can-you",
  label: "Your progress",
  instruction:
    "Explain your learning plan again without the model. Check what you can do now.",
  checks: [
    "Can you explain a method with by + gerund?",
    "Can you describe how you learn a specific skill?",
    "Can you contrast two methods with not by … but by …?",
    "Can you present three strategies, explain how each works, and say which works best?",
  ],
} satisfies CanYouData;
