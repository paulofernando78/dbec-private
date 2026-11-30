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
        "“Please submit the report before noon.” — She asked me to submit the report before noon.",
      question: "What must the listener do?",
      options: [
        "Send the report before twelve",
        "Read the report after lunch",
        "Send the report at midnight",
      ],
      answer: "Send the report before twelve",
    },
    {
      context:
        "“Don’t share the access code.” — He asked me not to share the access code.",
      question: "What does the reported sentence mean?",
      options: [
        "Give the code only to visitors",
        "Do not give the code to anyone",
        "Use the code later",
      ],
      answer: "Do not give the code to anyone",
    },
    {
      context:
        "“Could you reserve the conference room?” — The manager ___ the conference room.",
      question: "Which words complete the sentence?",
      options: [
        "asked me reserve",
        "asked to me reserve",
        "asked me to reserve",
      ],
      answer: "asked me to reserve",
    },
    {
      context:
        "Your boss says: “Submit the report before noon.” It is a firm instruction.",
      question: "How do you report it?",
      options: [
        "She asked me to submit the report before noon.",
        "She told me to submit the report before noon.",
        "She said me to submit the report before noon.",
      ],
      answer: "She told me to submit the report before noon.",
    },
  ],
} satisfies ConceptCheckData;
