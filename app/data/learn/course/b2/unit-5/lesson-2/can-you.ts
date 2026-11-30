import type { CanYouData } from "../../../lesson-step-types";

export const canYou = {
  type: "can-you",
  slug: "can-you",
  label: "Your progress",
  instruction: "Do the task again without the model. Check what you can do now.",
  checks: [
    "Can you report statements with said, claimed, and explained, shifting the tense and pronouns correctly?",
    "Can you report yes/no and information questions with if, whether, or a question word and statement word order?",
    "Can you report commands, advice, and promises with the right reporting verb and pattern?",
    "Can you produce an accurate reported account that separates confirmed information, rumor, warning, and promise?",
  ],
} satisfies CanYouData;
