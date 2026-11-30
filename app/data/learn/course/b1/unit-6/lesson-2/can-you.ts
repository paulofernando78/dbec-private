import type { CanYouData } from "../../../lesson-step-types";

export const canYou = {
  type: "can-you",
  slug: "can-you",
  label: "Your progress",
  instruction:
    "Talk about the repairs again without the model. Check what you can do now.",
  checks: [
    "Can you say what needs fixing with need + gerund?",
    "Can you use need + to be + past participle with the same meaning?",
    "Can you describe a repeated problem with keep + gerund?",
    "Can you prioritise three repairs and explain your order?",
  ],
} satisfies CanYouData;
