import type { ConceptCheckData } from "../../../lesson-step-types";

export const conceptCheck = {
  type: "concept-check",
  slug: "check-meaning",
  label: "Check meaning",
  instruction: "Check the meaning. Choose the answer that matches the sentence.",
  questions: [
    {
      context: "Could you tell Mary that she left her phone in my car?",
      question: "Is this relaying information or a command?",
      options: ["Information", "A command"],
      answer: "Information",
    },
    {
      context: "Can you tell Mary not to forget the reports?",
      question: "Does the speaker want Mary to forget the reports?",
      options: ["Yes", "No"],
      answer: "No",
    },
    {
      context: "Can you ask her if she’s graded our tests yet?",
      question: "Is this a yes/no question or a wh-question?",
      options: ["A yes/no question", "A wh-question"],
      answer: "A yes/no question",
    },
    {
      context: "Would you ask her what time I can talk to her?",
      question: "Is this a yes/no question or a wh-question?",
      options: ["A yes/no question", "A wh-question"],
      answer: "A wh-question",
    },
  ],
} satisfies ConceptCheckData;
