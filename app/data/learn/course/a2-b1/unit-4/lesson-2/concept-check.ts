import type { ConceptCheckData } from "../../../lesson-step-types";

export const conceptCheck = {
  type: "concept-check",
  slug: "check-meaning",
  label: "Check meaning",
  instruction:
    "Check the meaning. Choose the answer that matches the situation.",
  questions: [
    {
      context:
        "First, wash and chop the vegetables. Then, place them on a baking tray.",
      question: "What comes after chopping the vegetables?",
      options: [
        "Placing them on a tray",
        "Roasting them for an hour",
        "Serving them with rice",
      ],
      answer: "Placing them on a tray",
    },
    {
      context:
        "After that, roast the vegetables for twenty-five minutes. Finally, serve them with rice.",
      question: "What does finally introduce?",
      options: [
        "The first step of the recipe",
        "An optional ingredient",
        "The last step of the recipe",
      ],
      answer: "The last step of the recipe",
    },
    {
      context: "___, drizzle them with olive oil and add some seasoning.",
      question: "Which word completes the step?",
      options: ["Finally", "Next", "First"],
      answer: "Next",
    },
    {
      context: "You are giving the very first instruction in a recipe.",
      question: "Which sentence is appropriate?",
      options: [
        "First, wash and chop the vegetables.",
        "Finally, wash and chop the vegetables.",
        "After that, wash and chop the vegetables.",
      ],
      answer: "First, wash and chop the vegetables.",
    },
  ],
} satisfies ConceptCheckData;
