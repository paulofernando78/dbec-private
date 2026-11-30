import type { CanYouData } from "../../../lesson-step-types";

export const canYou = {
  type: "can-you",
  slug: "can-you",
  label: "Your progress",
  instruction:
    "Have the conversation again without the model. Check what you can do now.",
  checks: [
    "Can you ask for a favor with Can I…? and Could you…?",
    "Can you make a request more formal with Would it be all right if…?",
    "Can you ask someone to do something with Would you mind + gerund?",
    "Can you accept a favor and state the condition for accepting it?",
  ],
} satisfies CanYouData;
