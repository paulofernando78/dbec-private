import type { CanYouData } from "../../../lesson-step-types";

export const canYou = {
  type: "can-you",
  slug: "can-you",
  label: "Your progress",
  instruction: "Do the task again without the model. Check what you can do now.",
  checks: [
    "Can you describe an everyday ethical dilemma and say what you would do?",
    "Can you use unless, only if, and even if to test exceptions and conditions in an unreal situation?",
    "Can you form the opposites of ethical, legal, and responsible with the correct prefixes?",
    "Can you justify a decision with precise adjectives such as trustworthy, fair, and unethical?",
  ],
} satisfies CanYouData;
