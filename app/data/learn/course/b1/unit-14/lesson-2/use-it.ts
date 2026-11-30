import type { UseItData } from "../../../lesson-step-types";

export const useIt = {
  type: "use-it",
  slug: "use-it",
  label: "Use it",
  instruction:
    "Describe four jobs in a field you know. Read the model once. Then cover it and use your own ideas.",
  prompts: [
    "Define one job with who.",
    "Add extra information about a person with a non-defining clause.",
    "Define a place with where or a thing with which or that.",
    "Say what a person whose work you know does.",
  ],
  model: [
    ["A", "A game animator is someone who creates movement for digital characters."],
    ["B", "My cousin, who works as a news photographer, says the hours are long."],
    ["A", "A studio is a place where designers develop their ideas."],
    ["B", "And a storyboard artist draws the plan that guides the crew."],
  ],
} satisfies UseItData;
