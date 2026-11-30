import type { CanYouData } from "../../../lesson-step-types";

export const canYou = {
  type: "can-you",
  slug: "can-you",
  label: "Your progress",
  instruction: "Do the task again without the model. Check what you can do now.",
  checks: [
    "Can you describe someone’s personality with two contrastive adjective pairs?",
    "Can you use a gerund after enjoy, avoid, don’t mind, and a preposition?",
    "Can you contrast a past characteristic with a present change using used to and have become?",
    "Can you say what you would like to change and support it with a reason or example?",
  ],
} satisfies CanYouData;
