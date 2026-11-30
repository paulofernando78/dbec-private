import type { ConceptCheckData } from "../../../lesson-step-types";

export const conceptCheck = {
  type: "concept-check",
  slug: "check-meaning",
  label: "Check meaning",
  instruction:
    "Check the meaning. Choose the answer that matches the situation.",
  questions: [
    {
      context: "She has a rewarding job.",
      question: "What does this mean?",
      options: [
        "Her job is very short",
        "Her job is very loud",
        "Her job feels good and useful",
      ],
      answer: "Her job feels good and useful",
    },
    {
      context: "My job is interesting. — That sounds interesting.",
      question: "What is the second speaker doing?",
      options: [
        "Asking a question",
        "Reacting to an opinion",
        "Saying goodbye",
      ],
      answer: "Reacting to an opinion",
    },
    {
      context: "Her job ___ tiring.",
      question: "Which word completes the sentence?",
      options: ["are", "am", "is"],
      answer: "is",
    },
    {
      context: "Both sentences are correct. One uses be plus an adjective.",
      question: "Which sentence describes the job with be plus an adjective?",
      options: [
        "Her job is tiring.",
        "She has a tiring job.",
        "She has a job tiring.",
      ],
      answer: "Her job is tiring.",
    },
  ],
} satisfies ConceptCheckData;
