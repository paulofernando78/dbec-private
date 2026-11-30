import type { CanYouData } from "../../../lesson-step-types";

export const canYou = {
  type: "can-you",
  slug: "can-you",
  label: "Your progress",
  instruction: "Do the task again without the model. Check what you can do now.",
  checks: [
    "Can you choose between the present perfect and the simple past according to the time reference?",
    "Can you ask for the latest news with Have they…? and answer with a short present perfect response?",
    "Can you name and define news events such as a natural disaster, a political crisis, or a recession?",
    "Can you produce a news timeline that separates finished events from developments that are still relevant now?",
  ],
} satisfies CanYouData;
