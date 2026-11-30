import type { CanYouData } from "../../../lesson-step-types";

export const canYou = {
  type: "can-you",
  slug: "can-you",
  label: "Your progress",
  instruction:
    "Have the conversation again without the model. Check what you can do now.",
  checks: [
    "Can you describe the kind of people you like using who or that?",
    "Can you use who as the object of a relative clause, as in someone who I can talk to?",
    "Can you choose between who and that when you talk about a person?",
    "Can you list four qualities, choose the most important one, and give a reason?",
  ],
} satisfies CanYouData;
