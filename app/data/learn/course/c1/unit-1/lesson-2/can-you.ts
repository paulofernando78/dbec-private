import type { CanYouData } from "../../../lesson-step-types";

export const canYou = {
  type: "can-you",
  slug: "can-you",
  label: "Your progress",
  instruction:
    "Do the exchange again without the model. Check what you can do now, and give yourself one next step.",
  checks: [
    "Can you explain what maintaining a friendship requires, using a gerund as the subject?",
    "Can you give advice using be worth + -ing and mean + -ing?",
    "Can you disagree politely and explain your reason?",
    "Can you use three verbs with re- (reconnect, revisit, rebuild, reassure, reconsider) accurately?",
  ],
} satisfies CanYouData;
