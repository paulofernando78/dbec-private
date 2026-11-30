import type { ConceptCheckData } from "../../../lesson-step-types";

export const conceptCheck = {
  type: "concept-check",
  slug: "check-meaning",
  label: "Check meaning",
  instruction:
    "Check the meaning. Choose the answer that matches the situation.",
  questions: [
    {
      context: "A: Is your sister working in another city? B: Yes, she is.",
      question: "What is the sister doing?",
      options: [
        "She is working in another city.",
        "She is visiting another city.",
        "She is looking for a job.",
      ],
      answer: "She is working in another city.",
    },
    {
      context: "A: Where are you working now? B: I’m not working.",
      question: "What does B’s answer mean?",
      options: [
        "B has a job right now.",
        "B doesn’t have a job right now.",
        "B is retired.",
      ],
      answer: "B doesn’t have a job right now.",
    },
    {
      context: "My parents ___ English this year. (study)",
      question: "Which words complete the sentence?",
      options: ["study", "are studying", "studied"],
      answer: "are studying",
    },
    {
      context:
        "You want to know what your friend’s brother is doing these days.",
      question: "Which question is correct?",
      options: [
        "What your brother is doing?",
        "What is your brother doing?",
        "What does your brother doing?",
      ],
      answer: "What is your brother doing?",
    },
  ],
} satisfies ConceptCheckData;
