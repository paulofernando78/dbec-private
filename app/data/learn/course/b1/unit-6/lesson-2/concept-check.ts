import type { ConceptCheckData } from "../../../lesson-step-types";

export const conceptCheck = {
  type: "concept-check",
  slug: "check-meaning",
  label: "Check meaning",
  instruction: "Check the meaning. Choose the answer that matches the sentence.",
  questions: [
    {
      context: "The air conditioner needs to be serviced.",
      question: "Does someone need to service it?",
      options: ["Yes", "No"],
      answer: "Yes",
    },
    {
      context: "The alarm needs fixing.",
      question: "Does the alarm fix itself?",
      options: ["Yes", "No"],
      answer: "No",
    },
    {
      context: "The alarm keeps going off.",
      question: "Does this happen once or repeatedly?",
      options: ["Once", "Repeatedly"],
      answer: "Repeatedly",
    },
    {
      context: "The kitchen tap needs replacing.",
      question: "Is the tap working well?",
      options: ["Yes", "No"],
      answer: "No",
    },
  ],
} satisfies ConceptCheckData;
