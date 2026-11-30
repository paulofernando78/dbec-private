import type { UseItData } from "../../../lesson-step-types";

export const useIt = {
  type: "use-it",
  slug: "use-it",
  label: "Use it",
  instruction:
    "Tell a story about a mix-up while traveling. Read the model once. Then cover it and use your own ideas.",
  prompts: [
    "Open with a strong line such as I’ll never forget the time… and say where you were and what you expected.",
    "Set the background with the past perfect continuous, then interrupt it with a single simple past event.",
    "Add a going-back detail with The thing you have to know is…, sequence the next action with meanwhile or afterwards, and close with In the end or To make a long story short.",
    "Tell a five-stage story, then say what the turning point was and why it mattered.",
  ],
  model: [
    ["A", "I’ll never forget the time I waited at the wrong gate in Rome."],
    ["B", "What happened?"],
    ["A", "I’d been sitting there for an hour when I noticed that my flight had already left."],
    ["B", "I did the same thing last year. In the end, I caught a later flight, but I’ve never forgotten it."],
  ],
} satisfies UseItData;
