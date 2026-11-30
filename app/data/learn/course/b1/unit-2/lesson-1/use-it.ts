import type { UseItData } from "../../../lesson-step-types";

export const useIt = {
  type: "use-it",
  slug: "use-it",
  label: "Use it",
  instruction:
    "Talk about the jobs you would enjoy and explain why. Read the model once. Then cover it and use your own ideas.",
  prompts: [
    "Name two activities you would enjoy in a job.",
    "Say how each activity sounds, using a gerund as the subject.",
    "Say what you would be good at, using a gerund after a preposition.",
    "Rank three job features and explain your first choice.",
  ],
  model: [
    ["A", "Working with young people sounds rewarding to me."],
    ["B", "I’d love being a tour guide, but repeating the same information could get boring."],
    ["A", "I’d be good at testing games, because I notice small details."],
    ["B", "Then variety is your top priority, not salary."],
  ],
} satisfies UseItData;
