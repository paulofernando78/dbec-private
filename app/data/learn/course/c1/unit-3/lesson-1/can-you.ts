import type { CanYouData } from "../../../lesson-step-types";

export const canYou = {
  type: "can-you",
  slug: "can-you",
  label: "Your progress",
  instruction:
    "Hold the review again without the model. Check what you can do now, and give yourself one next step.",
  checks: [
    "Can you describe an innovation and its two main risks with precise adjectives?",
    "Can you use a, an, the, or no article correctly with abstract and uncountable nouns?",
    "Can you explain why a breakthrough might be irreversible without overstating the danger?",
    "Can you attach a condition to your approval and say what you would monitor?",
  ],
} satisfies CanYouData;
