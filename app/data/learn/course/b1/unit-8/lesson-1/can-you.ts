import type { CanYouData } from "../../../lesson-step-types";

export const canYou = {
  type: "can-you",
  slug: "can-you",
  label: "Your progress",
  instruction:
    "Have the discussion again without the model. Check what you can do now.",
  checks: [
    "Can you state a preference with I’d rather + verb?",
    "Can you compare two options with rather … than …?",
    "Can you use I’d prefer + to + verb or + gerund?",
    "Can you reach a group decision after comparing preferences?",
  ],
} satisfies CanYouData;
