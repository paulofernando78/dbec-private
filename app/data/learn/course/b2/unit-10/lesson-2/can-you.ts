import type { CanYouData } from "../../../lesson-step-types";

export const canYou = {
  type: "can-you",
  slug: "can-you",
  label: "Your progress",
  instruction: "Do the task again without the model. Check what you can do now.",
  checks: [
    "Can you ask a polite question with I’d like to know and statement word order?",
    "Can you use whether or if in an indirect yes/no question without inverting the subject and verb?",
    "Can you describe your reaction with two -ed adjectives such as baffled, frustrated, or annoyed?",
    "Can you respond to a complaint by acknowledging the feeling, offering a remedy, and explaining prevention?",
  ],
} satisfies CanYouData;
