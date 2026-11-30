import type { ConceptCheckData } from "../../../lesson-step-types";

export const conceptCheck = {
  type: "concept-check",
  slug: "check-meaning",
  label: "Check meaning",
  instruction:
    "Check the meaning. Choose the answer that matches the situation.",
  questions: [
    {
      context: "Mia called me yesterday.",
      question: "Who receives the call?",
      options: ["The speaker.", "Mia.", "Another person."],
      answer: "The speaker.",
    },
    {
      context: "I called Mia, but ___ didn’t answer.",
      question: "Which word completes the sentence?",
      options: ["her", "she", "hers"],
      answer: "she",
    },
    {
      context: "They are in a meeting. Send them an email.",
      question: "Who does “them” mean?",
      options: ["The speaker.", "One person.", "A group of people."],
      answer: "A group of people.",
    },
    {
      context: "Please call him back.",
      question: "Which sentence uses the object pronoun correctly?",
      options: ["She called I.", "I called her.", "Her called me."],
      answer: "I called her.",
    },
  ],
} satisfies ConceptCheckData;
