import type { CanYouData } from "../../../lesson-step-types";

export const canYou = {
  type: "can-you",
  slug: "can-you",
  label: "Your progress",
  instruction: "Do the task again without the model. Check what you can do now.",
  checks: [
    "Can you describe an expectation that was not met with was or were supposed to?",
    "Can you express past advice or criticism with should have plus a past participle?",
    "Can you distinguish had to, didn’t have to, and didn’t need to when you describe past obligations?",
    "Can you present an incident review that identifies the cause and proposes a corrective action?",
  ],
} satisfies CanYouData;
