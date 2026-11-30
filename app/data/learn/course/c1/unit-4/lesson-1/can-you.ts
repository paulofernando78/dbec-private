import type { CanYouData } from "../../../lesson-step-types";

export const canYou = {
  type: "can-you",
  slug: "can-you",
  label: "Your progress",
  instruction:
    "Swap cards and repeat the interview without the model. Check what you can do now, and give yourself one next step.",
  checks: [
    "Can you describe a superstition or ritual from your own culture and explain what it is meant to do?",
    "Can you compare two cultural readings of the same practice, using counts as, regarded as, and whereas?",
    "Can you report a widely held belief cautiously with it is claimed that, research suggests that, or people maintain that?",
    "Can you discuss luck without overclaiming, using good luck with, attribute to fate, and with reservations?",
  ],
} satisfies CanYouData;
