import type { CanYouData } from "../../../lesson-step-types";

export const canYou = {
  type: "can-you",
  slug: "can-you",
  label: "Your progress",
  instruction:
    "Deliver the pitch again without the model and with a different audience profile. Check what you can do now, and give yourself one next step.",
  checks: [
    "Can you describe what makes a communicator persuasive and support your view with an example you have heard?",
    "Can you give presentation advice using at least two passive structures (is strengthened by being framed, should be communicated, must be acknowledged)?",
    "Can you signal the decisive point and its consequence with a discourse marker such as crucially or otherwise?",
    "Can you acknowledge uncertainty without weakening your argument, and explain why the distinction matters?",
  ],
} satisfies CanYouData;
