import type { CanYouData } from "../../../lesson-step-types";

export const canYou = {
  type: "can-you",
  slug: "can-you",
  label: "Your progress",
  instruction:
    "Pass on the messages again without the model. Check what you can do now.",
  checks: [
    "Can you relay a statement with tell + person + that…?",
    "Can you relay a command with tell + person + (not) to…?",
    "Can you relay a yes/no question with ask + if/whether?",
    "Can you relay a wh-question and check your message against the original?",
  ],
} satisfies CanYouData;
