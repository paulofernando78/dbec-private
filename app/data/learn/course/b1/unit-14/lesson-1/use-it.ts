import type { UseItData } from "../../../lesson-step-types";

export const useIt = {
  type: "use-it",
  slug: "use-it",
  label: "Use it",
  instruction:
    "Explain how a product or a film is made. Read the model once. Then cover it and use your own ideas.",
  prompts: [
    "Name the product and the first stage.",
    "Describe the next stages in the passive.",
    "Say what is checked or tested.",
    "Present six stages in order and check the sequence with another pair.",
  ],
  model: [
    ["A", "First, a screenplay is chosen and a storyboard is prepared."],
    ["B", "What happens after the characters are drawn?"],
    ["A", "Their movements may be recorded with motion capture."],
    ["B", "Then the sound has to be added and the scene must be reviewed."],
  ],
} satisfies UseItData;
