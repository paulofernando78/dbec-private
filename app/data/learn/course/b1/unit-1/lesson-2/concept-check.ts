import type { ConceptCheckData } from "../../../lesson-step-types";

export const conceptCheck = {
  type: "concept-check",
  slug: "check-meaning",
  label: "Check meaning",
  instruction: "Check the meaning. Choose the answer that matches the sentence.",
  questions: [
    {
      context: "I can’t stand it when people arrive late.",
      question: "Is the speaker describing a reaction to a behavior?",
      options: ["Yes", "No"],
      answer: "Yes",
    },
    {
      context: "I don’t mind it when a friend answers the phone at dinner.",
      question: "Is the reaction positive, neutral, or negative?",
      options: ["Positive", "Neutral", "Negative"],
      answer: "Neutral",
    },
    {
      context: "It makes me happy when people do nice things for no reason.",
      question: "What does it refer to?",
      options: ["People doing nice things", "The speaker’s mood"],
      answer: "People doing nice things",
    },
    {
      context: "It bothers me when my doctor arrives late.",
      question: "Does bothers me mean I like this behavior?",
      options: ["Yes", "No"],
      answer: "No",
    },
  ],
} satisfies ConceptCheckData;
