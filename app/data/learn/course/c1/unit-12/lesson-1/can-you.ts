import type { CanYouData } from "../../../lesson-step-types";

export const canYou = {
  type: "can-you",
  slug: "can-you",
  label: "Your progress",
  instruction:
    "Present your decision again without the model. Check what you can do now, and give yourself one next step.",
  checks: [
    "Can you present a growth decision and explain what makes the opportunity attractive?",
    "Can you raise one hypothetical risk using Were … to … or Should … ?",
    "Can you describe a past decision with Had + subject + past participle and its consequence?",
    "Can you use work through, work on, and work out accurately in a business context?",
  ],
} satisfies CanYouData;
