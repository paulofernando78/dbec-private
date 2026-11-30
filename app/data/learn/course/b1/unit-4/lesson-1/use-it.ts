import type { UseItData } from "../../../lesson-step-types";

export const useIt = {
  type: "use-it",
  slug: "use-it",
  label: "Use it",
  instruction:
    "Tell a short story about a surprising moment. Read the model once. Then cover it and use your own ideas.",
  prompts: [
    "Set the scene with what was happening.",
    "Interrupt the background action with the main event.",
    "Add two more events in order.",
    "Say how the story ended and how people reacted.",
  ],
  model: [
    ["A", "I was walking home last night when I heard a loud crash."],
    ["B", "What were you doing when it happened?"],
    ["A", "I was listening to music, so I didn’t see the car at first."],
    ["B", "While people were calling for help, someone checked the driver."],
  ],
} satisfies UseItData;
