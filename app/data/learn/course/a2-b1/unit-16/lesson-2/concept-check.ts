import type { ConceptCheckData } from "../../../lesson-step-types";

export const conceptCheck = {
  type: "concept-check",
  slug: "check-meaning",
  label: "Check meaning",
  instruction:
    "Check the meaning. Choose the answer that matches the situation.",
  questions: [
    {
      context:
        "“I’m working from home today.” — She said that she was working from home that day.",
      question: "When is “that day”?",
      options: [
        "The day she spoke",
        "The day after she spoke",
        "Today, when we repeat her words",
      ],
      answer: "The day she spoke",
    },
    {
      context:
        "“I’ve finished the budget.” — He said he had finished the budget.",
      question: "What does the reported sentence tell us?",
      options: [
        "He will finish the budget later",
        "He finished the budget before he spoke",
        "He is finishing the budget now",
      ],
      answer: "He finished the budget before he spoke",
    },
    {
      context:
        "“I’ll send the invitations tomorrow.” — He said he ___ the invitations the following day.",
      question: "Which words complete the sentence?",
      options: ["will send", "would sent", "would send"],
      answer: "would send",
    },
    {
      context:
        "“I booked the restaurant yesterday.” You report this to a friend.",
      question: "Which sentence is correct?",
      options: [
        "She told me that she had booked the restaurant the day before.",
        "She said me that she had booked the restaurant the day before.",
        "She told that she had booked the restaurant the day before.",
      ],
      answer: "She told me that she had booked the restaurant the day before.",
    },
  ],
} satisfies ConceptCheckData;
