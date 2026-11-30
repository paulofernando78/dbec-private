import type { CanYouData } from "../../../lesson-step-types";

export const canYou = {
  type: "can-you",
  slug: "can-you",
  label: "Your progress",
  instruction:
    "Swap cards and repeat the task without the model. Check what you can do now, and give yourself one next step.",
  checks: [
    "Can you describe a film with precise adjectives such as arresting, unsettling, restrained, and affecting?",
    "Can you use a sentence adverb such as admittedly or curiously to concede a point before you criticize?",
    "Can you compare two viewers’ responses to the same film and explain what accounts for the difference?",
    "Can you recommend or warn against a film while acknowledging its strongest feature?",
  ],
} satisfies CanYouData;
