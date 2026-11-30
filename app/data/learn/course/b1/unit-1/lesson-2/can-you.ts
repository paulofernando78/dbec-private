import type { CanYouData } from "../../../lesson-step-types";

export const canYou = {
  type: "can-you",
  slug: "can-you",
  label: "Your progress",
  instruction:
    "Have the conversation again without the model. Check what you can do now.",
  checks: [
    "Can you describe two behaviors you appreciate using I like it when…?",
    "Can you describe two behaviors you dislike using I can't stand it when…?",
    "Can you describe a neutral reaction with I don't mind it when…?",
    "Can you compare your reactions with your partner's and report one shared reaction?",
  ],
} satisfies CanYouData;
