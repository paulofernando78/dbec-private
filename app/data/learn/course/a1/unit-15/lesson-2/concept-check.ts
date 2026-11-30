import type { ConceptCheckData } from "../../../lesson-step-types";

export const conceptCheck = {
  type: "concept-check",
  slug: "check-meaning",
  label: "Check meaning",
  instruction:
    "Check the meaning. Choose the answer that matches the situation.",
  questions: [
    {
      context: "A: Where did you grow up? B: I grew up in Curitiba.",
      question: "What does A want to know?",
      options: ["B’s hometown.", "B’s age.", "B’s job."],
      answer: "B’s hometown.",
    },
    {
      context: "___ did you move to São Paulo? — In 2015.",
      question: "Which question word completes the question?",
      options: ["Where", "When", "Why"],
      answer: "When",
    },
    {
      context: "A: Why did you study English? B: Because I needed it for work.",
      question: "What does B explain?",
      options: ["A reason.", "A time.", "A place."],
      answer: "A reason.",
    },
    {
      context: "A: ___ you born in Brazil? B: Yes, I was.",
      question: "Which word completes the question?",
      options: ["Did", "Was", "Were"],
      answer: "Were",
    },
  ],
} satisfies ConceptCheckData;
