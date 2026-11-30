import type { CanYouData } from "../../../lesson-step-types";

export const canYou = {
  type: "can-you",
  slug: "can-you",
  label: "Your progress",
  instruction:
    "Narrate the case study again without the model and with a different timeline. Check what you can do now, and give yourself one next step.",
  checks: [
    "Can you explain what made a particular achievement significant and support it with a specific detail?",
    "Can you describe the values behind exceptional achievement using at least three compound adjectives?",
    "Can you sequence a career or campaign clearly with only after, having + past participle, and by the time?",
    "Can you argue that far-reaching achievements come from collaboration rather than individual brilliance, and concede one exception?",
  ],
} satisfies CanYouData;
