import type { CanYouData } from "../../../lesson-step-types";

export const canYou = {
  type: "can-you",
  slug: "can-you",
  label: "Your progress",
  instruction:
    "Do the return again without the model. Check what you can do now, and give yourself one next step.",
  checks: [
    "Can you describe a shopping experience and say whether it was a genuine bargain or an impulse buy?",
    "Can you request a refund, an exchange, or a recommendation and place the direct and indirect objects correctly?",
    "Can you explain a shop’s policy to someone using explain or recommend + object + to + person?",
    "Can you advise someone who shops compulsively without sounding judgmental?",
  ],
} satisfies CanYouData;
