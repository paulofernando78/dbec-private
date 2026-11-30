import type { CanYouData } from "../../../lesson-step-types";

export const canYou = {
  type: "can-you",
  slug: "can-you",
  label: "Your progress",
  instruction:
    "Recommend the album again without the model. Check what you can do now, and give yourself one next step.",
  checks: [
    "Can you describe a piece of music using arrangement, rhythm, production, and at least one double comparative?",
    "Can you explain the difference between emotionally direct and structurally sophisticated?",
    "Can you recommend music and set a condition for the other person, as in I’ll try it if …?",
    "Can you respond to a recommendation you are unsure about without rejecting it outright?",
  ],
} satisfies CanYouData;
