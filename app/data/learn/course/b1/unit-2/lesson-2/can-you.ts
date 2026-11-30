import type { CanYouData } from "../../../lesson-step-types";

export const canYou = {
  type: "can-you",
  slug: "can-you",
  label: "Your progress",
  instruction:
    "Have the conversation again without the model. Check what you can do now.",
  checks: [
    "Can you compare two jobs with more, less, fewer, and (not) as … as?",
    "Can you compare using adjectives, verbs, nouns, and past participles?",
    "Can you organise your comparison with First of all, However, and In conclusion?",
    "Can you choose one job and support your choice with three comparisons?",
  ],
} satisfies CanYouData;
