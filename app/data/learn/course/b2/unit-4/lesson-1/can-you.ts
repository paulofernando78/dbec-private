import type { CanYouData } from "../../../lesson-step-types";

export const canYou = {
  type: "can-you",
  slug: "can-you",
  label: "Your progress",
  instruction: "Do the task again without the model. Check what you can do now.",
  checks: [
    "Can you reduce a time clause with after or while when both clauses share a subject?",
    "Can you use right after or right before with a gerund to show immediate sequence?",
    "Can you choose accurately between doze off, perk up, burn out, and turn in?",
    "Can you present an energy-management plan with its expected effects?",
  ],
} satisfies CanYouData;
