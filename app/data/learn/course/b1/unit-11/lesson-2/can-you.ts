import type { CanYouData } from "../../../lesson-step-types";

export const canYou = {
  type: "can-you",
  slug: "can-you",
  label: "Your progress",
  instruction:
    "Record the regret again without the model. Check what you can do now.",
  checks: [
    "Can you express regret with should have + past participle?",
    "Can you use shouldn’t have for a past mistake?",
    "Can you describe a hypothetical past with if + past perfect?",
    "Can you state the imagined result with would, could, or might have?",
  ],
} satisfies CanYouData;
