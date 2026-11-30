import type { UseItData } from "../../../lesson-step-types";

export const useIt = {
  type: "use-it",
  slug: "use-it",
  label: "Use it",
  instruction:
    "Produce an incident review identifying expectation, failure, responsibility, and corrective action. Read the model once. Then cover it and use your own ideas.",
  prompts: [
    "State what your team was supposed to do and what actually happened.",
    "Say what someone should have done differently, and explain why it mattered.",
    "Explain one thing nobody had to do or didn’t need to do before acting.",
    "Present your incident review: expectation, failure, responsibility, and corrective action.",
  ],
  model: [
    ["A", "We were supposed to test the video before the clients arrived, but nobody did."],
    ["B", "I should have confirmed that the final file was working. I assumed it had been solved."],
    ["A", "I didn’t need to wait for permission, so I should have spoken up when I noticed the problem."],
    ["B", "Next time we’ll identify the cause early, deal with the problem immediately, and use a checklist."],
  ],
} satisfies UseItData;
