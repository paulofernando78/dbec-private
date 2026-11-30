import type { CanYouData } from "../../../lesson-step-types";

export const canYou = {
  type: "can-you",
  slug: "can-you",
  label: "Your progress",
  instruction: "Do the task again without the model. Check what you can do now.",
  checks: [
    "Can you describe a creative person with three quality nouns and their adjective forms?",
    "Can you shorten a relative clause, as in someone able to think quickly, without changing the meaning?",
    "Can you explain which qualifications a creative job requires and why they matter?",
    "Can you recommend a candidate for a creative role and support your choice with two qualities?",
  ],
} satisfies CanYouData;
