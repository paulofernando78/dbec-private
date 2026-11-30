import type { UseItData } from "../../../lesson-step-types";

export const useIt = {
  type: "use-it",
  slug: "use-it",
  label: "Use it",
  instruction:
    "Create a sleep plan that links causes, conditions, and likely results. Read the model once. Then cover it and use your own ideas.",
  prompts: [
    "Describe a night when you could not sleep, using two sleep expressions.",
    "Explain one likely cause with considering that.",
    "State the condition that would improve the situation with unless or as long as.",
    "Present your plan: cause, condition, precaution, and expected result.",
  ],
  model: [
    ["A", "I often toss and turn for hours, even if I’m really tired when I get into bed."],
    ["B", "Considering that you check messages late at night, your brain never gets a chance to slow down."],
    ["A", "Unless I change that habit, I’ll keep feeling drowsy all day."],
    ["B", "Then silence your phone just in case work calls, and you should drift off faster."],
  ],
} satisfies UseItData;
