import type { CanYouData } from "../../../lesson-step-types";

export const canYou = {
  type: "can-you",
  slug: "can-you",
  label: "Your progress",
  instruction:
    "Have the discussion again without the model. Check what you can do now.",
  checks: [
    "Can you express purpose with to and in order to?",
    "Can you use for + noun + to + verb to name the person or thing?",
    "Can you describe personal qualities for success?",
    "Can you agree on four qualities and justify your top two?",
  ],
} satisfies CanYouData;
