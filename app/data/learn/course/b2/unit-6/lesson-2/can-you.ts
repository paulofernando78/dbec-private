import type { CanYouData } from "../../../lesson-step-types";

export const canYou = {
  type: "can-you",
  slug: "can-you",
  label: "Your progress",
  instruction: "Do the task again without the model. Check what you can do now.",
  checks: [
    "Can you use the past perfect continuous to describe an activity that was in progress before another past event?",
    "Can you contrast the present perfect and the present perfect continuous with stative verbs and completed actions?",
    "Can you sequence a story with afterwards, meanwhile, and the next thing I knew?",
    "Can you tell a structured five-stage story and explain its turning point and significance?",
  ],
} satisfies CanYouData;
