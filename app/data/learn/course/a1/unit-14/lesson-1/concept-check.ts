import type { ConceptCheckData } from "../../../lesson-step-types";

export const conceptCheck = {
  type: "concept-check",
  slug: "check-meaning",
  label: "Check meaning",
  instruction:
    "Check the meaning. Choose the answer that matches the situation.",
  questions: [
    {
      context: "On Saturday, I cleaned the house, and I washed the car.",
      question: "When did these activities happen?",
      options: ["Next weekend", "Last weekend", "Every weekend"],
      answer: "Last weekend",
    },
    {
      context: "She ___ at the party last night.",
      question: "Which word completes the sentence?",
      options: ["dance", "dancing", "danced"],
      answer: "danced",
    },
    {
      context: "A: Did you work or study? B: I studied English for one hour.",
      question: "What did B do?",
      options: ["Studied English.", "Worked all day.", "Watched TV."],
      answer: "Studied English.",
    },
    {
      context: "A: Did you clean the kitchen? B: Yes, I did.",
      question: "Which sentence says the kitchen was not cleaned?",
      options: [
        "I cleaned the kitchen.",
        "I didn’t clean the kitchen.",
        "I clean the kitchen.",
      ],
      answer: "I didn’t clean the kitchen.",
    },
  ],
} satisfies ConceptCheckData;
