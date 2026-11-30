import type { CanYouData } from "../../../lesson-step-types";

export const canYou = {
  type: "can-you",
  slug: "can-you",
  label: "Your progress",
  instruction:
    "Present the plan again without the model. Check what you can do now.",
  checks: [
    "Can you suggest a solution with one way to … is to …?",
    "Can you add alternatives with another way and the best way?",
    "Can you use an infinitive clause after get, as in get a station to run a story?",
    "Can you justify a three-step plan and explain your first priority?",
  ],
} satisfies CanYouData;
