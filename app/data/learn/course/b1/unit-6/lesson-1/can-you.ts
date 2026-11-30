import type { CanYouData } from "../../../lesson-step-types";

export const canYou = {
  type: "can-you",
  slug: "can-you",
  label: "Your progress",
  instruction:
    "Report the faults again without the model. Check what you can do now.",
  checks: [
    "Can you describe damage with past participle adjectives?",
    "Can you name a problem with a noun such as a tear, a dent, or a leak?",
    "Can you say where the problem is?",
    "Can you report four faults clearly?",
  ],
} satisfies CanYouData;
