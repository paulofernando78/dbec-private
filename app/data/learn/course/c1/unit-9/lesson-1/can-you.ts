import type { CanYouData } from "../../../lesson-step-types";

export const canYou = {
  type: "can-you",
  slug: "can-you",
  label: "Your progress",
  instruction:
    "Present the case again without the model. Check what you can do now, and give yourself one next step.",
  checks: [
    "Can you describe an animal’s physical characteristics and classify it accurately?",
    "Can you use whoever and whatever clauses to state responsibilities and conditions?",
    "Can you evaluate an ethical question about animal use and acknowledge the opposing interest?",
    "Can you distinguish animal welfare from conservation and explain how the two can conflict?",
  ],
} satisfies CanYouData;
