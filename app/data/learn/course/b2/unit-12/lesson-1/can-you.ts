import type { CanYouData } from "../../../lesson-step-types";

export const canYou = {
  type: "can-you",
  slug: "can-you",
  label: "Your progress",
  instruction: "Do the task again without the model. Check what you can do now.",
  checks: [
    "Can you describe what you are excited about and scared of in a new situation, with the right prepositions?",
    "Can you predict a completed achievement with by + deadline and the future perfect?",
    "Can you state how long an activity will have been in progress with the future perfect continuous?",
    "Can you explain how you will adjust to, get accustomed to, and take advantage of life abroad?",
  ],
} satisfies CanYouData;
