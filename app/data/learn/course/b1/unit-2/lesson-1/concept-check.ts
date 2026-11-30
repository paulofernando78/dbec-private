import type { ConceptCheckData } from "../../../lesson-step-types";

export const conceptCheck = {
  type: "concept-check",
  slug: "check-meaning",
  label: "Check meaning",
  instruction: "Check the meaning. Choose the answer that matches the sentence.",
  questions: [
    {
      context: "Playing games all day would be lots of fun.",
      question: "Is playing games the activity being evaluated?",
      options: ["Yes", "No"],
      answer: "Yes",
    },
    {
      context: "She’d be good at testing games.",
      question: "Does the gerund come after a preposition here?",
      options: ["Yes", "No"],
      answer: "Yes",
    },
    {
      context: "He’d enjoy working with animals.",
      question: "Is working the object of enjoy?",
      options: ["Yes", "No"],
      answer: "Yes",
    },
    {
      context: "Being a flight attendant sounds exciting.",
      question: "What sounds exciting?",
      options: ["The job", "The flight attendant’s name"],
      answer: "The job",
    },
  ],
} satisfies ConceptCheckData;
