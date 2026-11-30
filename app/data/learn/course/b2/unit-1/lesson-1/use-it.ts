import type { UseItData } from "../../../lesson-step-types";

export const useIt = {
  type: "use-it",
  slug: "use-it",
  label: "Use it",
  instruction:
    "Describe your personality and the changes you would like to make. Read the model once. Then cover it and use your own ideas.",
  prompts: [
    "Describe yourself with two contrastive adjective pairs and give an example of each.",
    "Talk about what you enjoy, avoid, or don’t mind doing, using a gerund each time.",
    "Explain one way you have changed, using used to and have become.",
    "Say what you would like to change and why, then compare answers with your partner.",
  ],
  model: [
    ["A", "I’m fairly laid-back, but I avoid talking about myself in meetings."],
    ["B", "I’m the opposite. I don’t mind expressing my opinions, but I can’t stand being interrupted."],
    ["A", "I used to be quite reserved, but I’ve become more confident since I changed jobs."],
    ["B", "I’d like to be more spontaneous and stop planning everything, because I miss opportunities."],
  ],
} satisfies UseItData;
