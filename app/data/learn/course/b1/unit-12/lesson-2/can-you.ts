import type { CanYouData } from "../../../lesson-step-types";

export const canYou = {
  type: "can-you",
  slug: "can-you",
  label: "Your progress",
  instruction:
    "Explain the events again without the model. Check what you can do now.",
  checks: [
    "Can you give a reason with because and since + clause?",
    "Can you give a reason with because of, due to, and for + noun?",
    "Can you use the reason that… to introduce a cause?",
    "Can you present three cause-and-result pairs clearly?",
  ],
} satisfies CanYouData;
