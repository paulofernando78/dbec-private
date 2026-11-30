import type { UseItData } from "../../../lesson-step-types";

export const useIt = {
  type: "use-it",
  slug: "use-it",
  label: "Use it",
  instruction:
    "Discuss what success requires in a field you know. Read the model once. Then cover it and use your own ideas.",
  prompts: [
    "Name the field or project and its goal.",
    "Use to or in order to to explain the purpose.",
    "Describe three qualities with adjectives from the lesson.",
    "Choose the four most important qualities and justify your top two.",
  ],
  model: [
    ["A", "To succeed in this field, you need to remain adaptable."],
    ["B", "I agree. For a team to work well, everyone also has to communicate clearly."],
    ["A", "And having the courage to fail is part of becoming innovative."],
    ["B", "So our top qualities are adaptability and clear communication."],
  ],
} satisfies UseItData;
