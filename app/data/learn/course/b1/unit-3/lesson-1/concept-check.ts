import type { ConceptCheckData } from "../../../lesson-step-types";

export const conceptCheck = {
  type: "concept-check",
  slug: "check-meaning",
  label: "Check meaning",
  instruction: "Check the meaning. Choose the answer that matches the sentence.",
  questions: [
    {
      context: "Can I borrow your car, please?",
      question: "Who will use the car?",
      options: ["The speaker", "The owner"],
      answer: "The speaker",
    },
    {
      context: "Could you lend me your truck?",
      question: "Who has the truck during the loan?",
      options: ["The speaker", "The owner"],
      answer: "The speaker",
    },
    {
      context: "Would it be all right if I used your credit card?",
      question: "Is the speaker checking permission?",
      options: ["Yes", "No"],
      answer: "Yes",
    },
    {
      context: "Would you mind helping me on Sunday?",
      question: "Is the speaker making a request?",
      options: ["Yes", "No"],
      answer: "Yes",
    },
  ],
} satisfies ConceptCheckData;
