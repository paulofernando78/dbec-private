import type { CanYouData } from "../../../lesson-step-types";

export const canYou = {
  type: "can-you",
  slug: "can-you",
  label: "Your progress",
  instruction:
    "Describe the problem again without the model. Check what you can do now.",
  checks: [
    "Can you describe an ongoing problem with the present continuous passive?",
    "Can you describe a completed result with the present perfect passive?",
    "Can you introduce a cause with due to, because of, as a result of, or through?",
    "Can you present a problem profile with causes and current effects?",
  ],
} satisfies CanYouData;
