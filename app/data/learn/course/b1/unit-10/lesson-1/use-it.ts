import type { UseItData } from "../../../lesson-step-types";

export const useIt = {
  type: "use-it",
  slug: "use-it",
  label: "Use it",
  instruction:
    "Present a short timeline of an event you know. Read the model once. Then cover it and use your own ideas.",
  prompts: [
    "Name the event and say when it began.",
    "Add two stages with during and over the following decade.",
    "Say what changed and how long it lasted.",
    "Connect the past to now with since then.",
  ],
  model: [
    ["A", "The first home consoles appeared during the 1970s."],
    ["B", "How long did they take to become popular?"],
    ["A", "Over the following decade, they became an overnight sensation in many homes."],
    ["B", "Since then, gaming has influenced music, film, and education."],
  ],
} satisfies UseItData;
