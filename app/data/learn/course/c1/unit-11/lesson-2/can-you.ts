import type { CanYouData } from "../../../lesson-step-types";

export const canYou = {
  type: "can-you",
  slug: "can-you",
  label: "Your progress",
  instruction:
    "Run the interview again without the model, using the second pair of nominee cards. Check what you can do now, and give yourself one next step.",
  checks: [
    "Can you explain why a particular person is admirable and support the claim with something they actually did?",
    "Can you describe an effective role model using at least three compound adjectives such as clear-sighted, warm-hearted, level-headed, or self-effacing?",
    "Can you discuss heroic behaviour in ordinary life with phrasal verbs such as step up, own up to, and back down?",
    "Can you explain how admitting a mistake can increase someone’s influence, and give a concrete example?",
  ],
} satisfies CanYouData;
