import type { CanYouData } from "../../../lesson-step-types";

export const canYou = {
  type: "can-you",
  slug: "can-you",
  label: "Your progress",
  instruction:
    "Swap cards and repeat the task without the model. Check what you can do now, and give yourself one next step.",
  checks: [
    "Can you report a claim without naming the source, using is believed to have been, was alleged to have, and it has been suggested that?",
    "Can you place two events in the right order with a perfect passive report such as is thought to have been edited?",
    "Can you judge a story with precise language, distinguishing unfounded, unsubstantiated, and fabricated?",
    "Can you explain why a hoax spread and still qualify your own position on it?",
  ],
} satisfies CanYouData;
