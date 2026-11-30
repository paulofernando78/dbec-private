import type { CanYouData } from "../../../lesson-step-types";

export const canYou = {
  type: "can-you",
  slug: "can-you",
  label: "Your progress",
  instruction:
    "Have the conversation again without the model. Check what you can do now.",
  checks: [
    "Can you build a noun phrase with a relative clause, as in something I’d be worried about?",
    "Can you say what you would miss and who you would miss the most?",
    "Can you describe a feeling with adjectives such as excited, worried, and insecure?",
    "Can you present two benefits and two challenges of living abroad?",
  ],
} satisfies CanYouData;
