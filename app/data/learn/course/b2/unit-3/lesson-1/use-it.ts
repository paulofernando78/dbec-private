import type { UseItData } from "../../../lesson-step-types";

export const useIt = {
  type: "use-it",
  slug: "use-it",
  label: "Use it",
  instruction:
    "Choose one destination you would like to visit and present it to a partner. Read the model once. Then cover it and use your own ideas.",
  prompts: [
    "Name two cities you are considering and say which one you would choose first.",
    "Describe your chosen city with two defining relative clauses about its features.",
    "Add one non-defining clause with which or where to give extra information.",
    "Present three relevant features and one reservation, then answer your partner’s objection politely.",
  ],
  model: [
    ["A", "I’d choose Lisbon. It’s a city that has affordable food and a mild climate all year."],
    ["B", "That’s true, but Porto, which is smaller and quieter, might suit us better in summer."],
    ["A", "I know what you mean, but the neighborhoods where the old trams run are exactly what I want to see."],
    ["B", "Fair enough. Let’s go to Lisbon in May, when the streets are less crowded."],
  ],
} satisfies UseItData;
