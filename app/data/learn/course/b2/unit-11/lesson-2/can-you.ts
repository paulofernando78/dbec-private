import type { CanYouData } from "../../../lesson-step-types";

export const canYou = {
  type: "can-you",
  slug: "can-you",
  label: "Your progress",
  instruction: "Do the task again without the model. Check what you can do now.",
  checks: [
    "Can you name your core values and switch correctly between noun and adjective forms?",
    "Can you express a present wish with I wish plus the simple past or could?",
    "Can you describe a past regret with I wish I’d and imagine its alternative result with if I’d … could have …?",
    "Can you use if only to state a strong wish or regret and explain what it reveals about your values?",
  ],
} satisfies CanYouData;
