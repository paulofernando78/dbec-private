import type { ConceptCheckData } from "../../../lesson-step-types";

export const conceptCheck = {
  type: "concept-check",
  slug: "check-meaning",
  label: "Check meaning",
  instruction: "Check the meaning. Choose the answer that matches the sentence.",
  questions: [
    {
      context: "This is the most practical option, isn’t it?",
      question: "Does the speaker expect agreement?",
      options: ["Yes", "No"],
      answer: "Yes",
    },
    {
      context: "We shouldn’t ignore the long-term costs, should we?",
      question: "Does the speaker think ignoring the costs is a good idea?",
      options: ["Yes", "No"],
      answer: "No",
    },
    {
      context: "There aren’t any noise pollution laws, are there?",
      question: "Is the tag positive or negative?",
      options: ["Positive", "Negative"],
      answer: "Positive",
    },
    {
      context: "It isn’t easy to find a nice apartment, is it?",
      question: "Is the main clause positive or negative?",
      options: ["Positive", "Negative"],
      answer: "Negative",
    },
  ],
} satisfies ConceptCheckData;
