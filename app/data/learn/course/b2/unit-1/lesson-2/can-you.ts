import type { CanYouData } from "../../../lesson-step-types";

export const canYou = {
  type: "can-you",
  slug: "can-you",
  label: "Your progress",
  instruction: "Do the task again without the model. Check what you can do now.",
  checks: [
    "Can you describe a family arrangement using at least three family terms?",
    "Can you state an advantage and a disadvantage with a noun clause after be?",
    "Can you compare two families using one similarity and one difference?",
    "Can you reach a conclusion about which arrangement you would prefer, and explain why?",
  ],
} satisfies CanYouData;
