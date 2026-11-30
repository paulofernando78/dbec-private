import type { UseItData } from "../../../lesson-step-types";

export const useIt = {
  type: "use-it",
  slug: "use-it",
  label: "Use it",
  instruction:
    "Complain about an everyday annoyance in your building or neighborhood, then suggest a solution. Read the model once. Then cover it and use your own ideas.",
  prompts: [
    "Describe two annoyances, using a relative-clause subject such as Something that bugs me or The thing I can’t stand.",
    "Add a when-clause to explain exactly when the problem happens.",
    "Use one drive, get, or make collocation to say how the behavior affects you.",
    "Make the complaint tactfully to a neighbor and suggest one practical solution.",
  ],
  model: [
    ["A", "Something that bugs me is neighbors who leave their rubbish in the hallway."],
    ["B", "I know exactly what you mean. What gets on my nerves is that they do it even when the bins outside are empty."],
    ["A", "Loud music also drives me crazy, especially after eleven."],
    ["B", "I hate to mention this, but maybe we should ask them together, politely, and suggest a rota."],
  ],
} satisfies UseItData;
