import type { CanYouData } from "../../../lesson-step-types";

export const canYou = {
  type: "can-you",
  slug: "can-you",
  label: "Your progress",
  instruction:
    "Swap cards and pitch the second programme without the model. Check what you can do now, and give yourself one next step.",
  checks: [
    "Can you explain why a programme succeeds using so … that and such … that accurately?",
    "Can you describe the balance between familiarity and uncertainty in a format?",
    "Can you present a concept for a new show in four sentences, naming its genre and its premise?",
    "Can you negotiate a change to your idea and accept a risk without abandoning the concept?",
  ],
} satisfies CanYouData;
