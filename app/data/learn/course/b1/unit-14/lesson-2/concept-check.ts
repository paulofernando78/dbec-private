import type { ConceptCheckData } from "../../../lesson-step-types";

export const conceptCheck = {
  type: "concept-check",
  slug: "check-meaning",
  label: "Check meaning",
  instruction: "Check the meaning. Choose the answer that matches the sentence.",
  questions: [
    {
      context: "A mediator is someone who helps people resolve conflicts.",
      question: "Does the clause define mediator?",
      options: ["Yes", "No"],
      answer: "Yes",
    },
    {
      context: "My uncle, who is an architect, designs public buildings.",
      question: "Is the information between the commas additional?",
      options: ["Yes", "No"],
      answer: "Yes",
    },
    {
      context: "The laboratory where she works develops medical equipment.",
      question: "Does where refer to a place?",
      options: ["Yes", "No"],
      answer: "Yes",
    },
    {
      context: "Engineers whose projects affect public safety need strong ethics.",
      question: "Does whose show possession?",
      options: ["Yes", "No"],
      answer: "Yes",
    },
  ],
} satisfies ConceptCheckData;
