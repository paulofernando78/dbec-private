import type { CanYouData } from "../../../lesson-step-types";

export const canYou = {
  type: "can-you",
  slug: "can-you",
  label: "Your progress",
  instruction:
    "Give the advice again without the model. Check what you can do now.",
  checks: [
    "Can you describe an expected custom with when + present simple?",
    "Can you say what people are and aren’t supposed to do?",
    "Can you use if to describe a possible condition?",
    "Can you produce a four-point guide with expectations and conditions?",
  ],
} satisfies CanYouData;
