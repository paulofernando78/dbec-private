import type { ConceptCheckData } from "../../../lesson-step-types";

export const conceptCheck = {
  type: "concept-check",
  slug: "check-meaning",
  label: "Check meaning",
  instruction: "Check the meaning. Choose the answer that matches the sentence.",
  questions: [
    {
      context: "I remember vocabulary by using it.",
      question: "Does by introduce the method?",
      options: ["Yes", "No"],
      answer: "Yes",
    },
    {
      context: "She became confident by practising.",
      question: "Was practice the way she became confident?",
      options: ["Yes", "No"],
      answer: "Yes",
    },
    {
      context: "The best way to learn slang is not by watching the news but by watching TV series.",
      question: "Which method is recommended?",
      options: ["Watching TV series", "Watching the news"],
      answer: "Watching TV series",
    },
    {
      context: "You can become more organized by using a planner.",
      question: "Is the planner the method or the result?",
      options: ["The method", "The result"],
      answer: "The method",
    },
  ],
} satisfies ConceptCheckData;
