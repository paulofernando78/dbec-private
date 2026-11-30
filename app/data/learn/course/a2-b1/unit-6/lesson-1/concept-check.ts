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
        "A: Could you turn off the kitchen light? B: Sure. I’ll turn the kitchen light off after I finish the dishes.",
      question: "When will B turn off the light?",
      options: [
        "Before finishing the dishes",
        "After finishing the dishes",
        "Tomorrow morning",
      ],
      answer: "After finishing the dishes",
    },
    {
      context: "Please pick up the packages. — Okay. I’ll pick ___ up.",
      question: "Which word completes B’s answer?",
      options: ["they", "their", "them"],
      answer: "them",
    },
    {
      context: "The packages are heavy. Could you pick ___?",
      question: "Which words complete the request?",
      options: ["them up", "up them", "up to them"],
      answer: "them up",
    },
    {
      context:
        "Your roommate leaves the kitchen light on, and you want to ask politely.",
      question: "Which sentence makes the request?",
      options: [
        "I’ll turn off the kitchen light.",
        "Could you turn off the kitchen light?",
        "I turned off the kitchen light.",
      ],
      answer: "Could you turn off the kitchen light?",
    },
  ],
} satisfies ConceptCheckData;
