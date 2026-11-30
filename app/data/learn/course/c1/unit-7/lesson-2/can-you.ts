import type { CanYouData } from "../../../lesson-step-types";

export const canYou = {
  type: "can-you",
  slug: "can-you",
  label: "Your progress",
  instruction:
    "Present the proposal again without the model. Check what you can do now, and give yourself one next step.",
  checks: [
    "Can you describe how someone reacted, using as if or as though with the correct verb form?",
    "Can you explain a change using the way rather than the way how?",
    "Can you use three collocations with change (a turning point, a change of heart, from the outset) accurately?",
    "Can you propose a change and respond to scepticism without dismissing it?",
  ],
} satisfies CanYouData;
