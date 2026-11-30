import type { UseItData } from "../../../lesson-step-types";

export const useIt = {
  type: "use-it",
  slug: "use-it",
  label: "Use it",
  instruction:
    "Explain a past event you don’t understand. Read the model once. Then cover it and use your own ideas.",
  prompts: [
    "Describe the event and what you know for sure.",
    "Give a strong explanation with must have.",
    "Give two possible explanations with may, might, or could have.",
    "Rank the three explanations by certainty and say why.",
  ],
  model: [
    ["A", "Sam never arrived for dinner. He must have forgotten."],
    ["B", "He couldn’t have forgotten. He talked about it yesterday."],
    ["A", "Then he may have had an emergency."],
    ["B", "Or his phone might have stopped working. That’s the most likely explanation."],
  ],
} satisfies UseItData;
