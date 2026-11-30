import type { ConceptCheckData } from "../../../lesson-step-types";

export const conceptCheck = {
  type: "concept-check",
  slug: "check-meaning",
  label: "Check meaning",
  instruction: "Check the meaning. Choose the answer that matches the sentence.",
  questions: [
    {
      context: "More affordable housing should be built near transportation hubs.",
      question: "Is this a recommendation or a completed action?",
      options: ["A recommendation", "A completed action"],
      answer: "A recommendation",
    },
    {
      context: "Public spaces must be designed for everyone.",
      question: "Is this presented as necessary?",
      options: ["Yes", "No"],
      answer: "Yes",
    },
    {
      context: "Pet owners shouldn’t be allowed to walk dogs without a leash.",
      question: "Is this a rule about permission?",
      options: ["Yes", "No"],
      answer: "Yes",
    },
    {
      context: "Something has to be done to stop littering.",
      question: "Does has to be done mean it is optional?",
      options: ["Yes", "No"],
      answer: "No",
    },
  ],
} satisfies ConceptCheckData;
