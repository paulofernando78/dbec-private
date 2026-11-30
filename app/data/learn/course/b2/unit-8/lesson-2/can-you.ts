import type { CanYouData } from "../../../lesson-step-types";

export const canYou = {
  type: "can-you",
  slug: "can-you",
  label: "Your progress",
  instruction: "Do the task again without the model. Check what you can do now.",
  checks: [
    "Can you describe a problem with the collocations analyze the situation and identify the problem?",
    "Can you propose two alternatives before you make a decision?",
    "Can you add a which clause that comments on a whole idea rather than on one noun?",
    "Can you recommend a solution, predict its consequence, and suggest a pilot?",
  ],
} satisfies CanYouData;
