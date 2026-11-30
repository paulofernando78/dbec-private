import type { UseItData } from "../../../lesson-step-types";

export const useIt = {
  type: "use-it",
  slug: "use-it",
  label: "Use it",
  instruction:
    "Call a service provider about a problem with a bill or subscription. Read the model once. Then cover it and use your own ideas.",
  prompts: [
    "Ask two polite questions about the charge, using I’d like to know and My main concern is.",
    "Frame one thing you don’t understand with I wonder how or What I don’t understand is.",
    "Describe how the problem made you feel, using two -ed adjectives.",
    "Respond to your partner’s complaint by acknowledging the feeling, offering a remedy, and explaining prevention.",
  ],
  model: [
    ["A", "I’d like to know why my subscription was renewed without a reminder."],
    ["B", "I understand why you’re frustrated, and I can see the renewal on your account."],
    ["A", "I wonder how it happened, because I cancelled last month and felt baffled when I saw the charge."],
    ["B", "I’ll reverse the charge today and send a confirmation, which should prevent this from happening again."],
  ],
} satisfies UseItData;
