import type { CanYouData } from "../../../lesson-step-types";

export const canYou = {
  type: "can-you",
  slug: "can-you",
  label: "Your progress",
  instruction:
    "Hold the careers conversation again without the model. Check what you can do now, and give yourself one next step.",
  checks: [
    "Can you describe an environmentally focused career and the conditions people work in?",
    "Can you use whenever and wherever for general times and places, and when and where for specific ones?",
    "Can you use at least one nature-related idiom naturally in a conversation about work?",
    "Can you compare two career paths and justify a choice with reference to your own constraints?",
  ],
} satisfies CanYouData;
