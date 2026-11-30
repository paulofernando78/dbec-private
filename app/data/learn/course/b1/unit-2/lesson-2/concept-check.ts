import type { ConceptCheckData } from "../../../lesson-step-types";

export const conceptCheck = {
  type: "concept-check",
  slug: "check-meaning",
  label: "Check meaning",
  instruction: "Check the meaning. Choose the answer that matches the sentence.",
  questions: [
    {
      context: "Nursing is more emotionally demanding than accounting.",
      question: "Which job is more demanding?",
      options: ["Nursing", "Accounting"],
      answer: "Nursing",
    },
    {
      context: "A surgeon earns more than a tour guide.",
      question: "Does the surgeon earn less?",
      options: ["Yes", "No"],
      answer: "No",
    },
    {
      context: "This role offers fewer benefits but greater flexibility.",
      question: "Does the role offer more benefits?",
      options: ["Yes", "No"],
      answer: "No",
    },
    {
      context: "Project managers are better paid than interns.",
      question: "Who earns more?",
      options: ["Project managers", "Interns"],
      answer: "Project managers",
    },
  ],
} satisfies ConceptCheckData;
