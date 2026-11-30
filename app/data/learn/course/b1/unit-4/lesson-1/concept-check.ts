import type { ConceptCheckData } from "../../../lesson-step-types";

export const conceptCheck = {
  type: "concept-check",
  slug: "check-meaning",
  label: "Check meaning",
  instruction: "Check the meaning. Choose the answer that matches the sentence.",
  questions: [
    {
      context: "I was walking home when I heard a crash.",
      question: "Which action was already in progress?",
      options: ["Walking home", "Hearing the crash"],
      answer: "Walking home",
    },
    {
      context: "While people were calling for help, I checked the driver.",
      question: "Did the two actions happen at the same time?",
      options: ["Yes", "No"],
      answer: "Yes",
    },
    {
      context: "As scientists were doing research, they discovered something new.",
      question: "Which action is the background?",
      options: ["Doing research", "Discovering something"],
      answer: "Doing research",
    },
    {
      context: "A man was looking for his cat when he found a package.",
      question: "Which action started first?",
      options: ["Looking for the cat", "Finding the package"],
      answer: "Looking for the cat",
    },
  ],
} satisfies ConceptCheckData;
