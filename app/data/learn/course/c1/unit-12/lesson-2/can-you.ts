import type { CanYouData } from "../../../lesson-step-types";

export const canYou = {
  type: "can-you",
  slug: "can-you",
  label: "Your progress",
  instruction:
    "Compare the two offers again without the model. Check what you can do now, and give yourself one next step.",
  checks: [
    "Can you describe a job offer, including its salary, autonomy, and one condition?",
    "Can you test a claim with provided that and unless?",
    "Can you qualify a generalisation about workplaces using even if or insofar as?",
    "Can you explain what success at work should be measured by, and support your view with an example?",
  ],
} satisfies CanYouData;
