import type { CanYouData } from "../../../lesson-step-types";

export const canYou = {
  type: "can-you",
  slug: "can-you",
  label: "Your progress",
  instruction:
    "Tell the story again without the model. Check what you can do now.",
  checks: [
    "Can you describe a background action with the past continuous?",
    "Can you interrupt it with a main event in the simple past?",
    "Can you link two actions with while, as, or when?",
    "Can you tell a five-event story in a clear order?",
  ],
} satisfies CanYouData;
