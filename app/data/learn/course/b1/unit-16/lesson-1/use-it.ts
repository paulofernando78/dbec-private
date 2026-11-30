import type { UseItData } from "../../../lesson-step-types";

export const useIt = {
  type: "use-it",
  slug: "use-it",
  label: "Use it",
  instruction:
    "Describe three accomplishments and what they mean to you. Read the model once. Then cover it and use your own ideas.",
  prompts: [
    "Name your proudest accomplishment as a gerund phrase.",
    "Add two more accomplishments with managed to and able to.",
    "Explain what each experience taught you.",
    "Present three achievements, explain their significance, and justify your top accomplishment.",
  ],
  model: [
    ["A", "Completing my degree while working full time is my proudest accomplishment."],
    ["B", "I managed to finish my first marathon last year."],
    ["A", "Becoming more self-sufficient helped me succeed."],
    ["B", "That’s impressive. Which achievement taught you the most?"],
  ],
} satisfies UseItData;
