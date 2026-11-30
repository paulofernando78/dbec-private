import type { CanYouData } from "../../../lesson-step-types";

export const canYou = {
  type: "can-you",
  slug: "can-you",
  label: "Your progress",
  instruction:
    "Give the career advice again without the model. Check what you can do now, and give yourself one next step.",
  checks: [
    "Can you describe how an experienced performer typically responds to a bad show, using will?",
    "Can you talk about your own past habits using would?",
    "Can you use three industry idioms (big break, overnight success, pay your dues, support slot) accurately?",
    "Can you define success for yourself and justify the definition?",
  ],
} satisfies CanYouData;
