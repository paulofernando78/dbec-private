import type { CanYouData } from "../../../lesson-step-types";

export const canYou = {
  type: "can-you",
  slug: "can-you",
  label: "Your progress",
  instruction:
    "Discuss the problem again without the model. Check what you can do now.",
  checks: [
    "Can you use multi-word phrasal verbs such as come up with, cut down on, and look into?",
    "Can you suggest with maybe you could…, what about…, and why don't you…?",
    "Can you reject an option politely and give a reason?",
    "Can you choose the best solution, justify it, and explain why you rejected two alternatives?",
  ],
} satisfies CanYouData;
