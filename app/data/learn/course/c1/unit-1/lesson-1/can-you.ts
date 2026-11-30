import type { CanYouData } from "../../../lesson-step-types";

export const canYou = {
  type: "can-you",
  slug: "can-you",
  label: "Your progress",
  instruction:
    "Discuss the dilemma again without the model. Check what you can do now, and give yourself one next step.",
  checks: [
    "Can you define what makes a true friend and support your view with an example?",
    "Can you describe a friend using at least three expressions from this lesson (fall back on, take for granted, perceptive, judgmental, have a lot in common)?",
    "Can you explain the difference between reciprocity and keeping score?",
    "Can you disagree with someone politely and still keep the conversation friendly?",
  ],
} satisfies CanYouData;
