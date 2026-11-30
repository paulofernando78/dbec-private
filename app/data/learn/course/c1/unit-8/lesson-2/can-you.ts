import type { CanYouData } from "../../../lesson-step-types";

export const canYou = {
  type: "can-you",
  slug: "can-you",
  label: "Your progress",
  instruction:
    "Present and review the campaign again without the model. Check what you can do now, and give yourself one next step.",
  checks: [
    "Can you describe how a campaign targets its audience and name the techniques it uses?",
    "Can you use the subjunctive accurately after It is essential that, recommend that, and insist that?",
    "Can you distinguish persuasion from manipulation and justify where you draw the line?",
    "Can you evaluate whether a marketing practice is ethical and support your judgment with evidence?",
  ],
} satisfies CanYouData;
