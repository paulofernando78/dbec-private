import type { ConceptCheckData } from "../../../lesson-step-types";

export const conceptCheck = {
  type: "concept-check",
  slug: "check-meaning",
  label: "Check meaning",
  instruction:
    "Check the meaning. Choose the answer that matches the situation.",
  questions: [
    {
      context: "A: Are you free after class? B: Yes, I am.",
      question: "What does B’s answer mean?",
      options: [
        "B is free after class.",
        "B is busy after class.",
        "B is late for class.",
      ],
      answer: "B is free after class.",
    },
    {
      context: "A: Is Sofia from Mexico? B: No, she isn’t.",
      question: "What do we know about Sofia?",
      options: [
        "She is from Mexico.",
        "She is not from Mexico.",
        "She is from Spain.",
      ],
      answer: "She is not from Mexico.",
    },
    {
      context: "___ your classes interesting? (they)",
      question: "Which word completes the question?",
      options: ["Is", "Are", "Am"],
      answer: "Are",
    },
    {
      context: "You want to know your classmate’s favorite subject.",
      question: "Which question is correct?",
      options: [
        "What’s your favorite subject?",
        "Who’s your favorite subject?",
        "Where’s your favorite subject?",
      ],
      answer: "What’s your favorite subject?",
    },
  ],
} satisfies ConceptCheckData;
