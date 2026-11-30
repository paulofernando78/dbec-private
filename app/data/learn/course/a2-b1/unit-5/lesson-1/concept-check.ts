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
        "A: What are you going to do during spring break? B: I’m going to visit my cousin in Florianópolis.",
      question: "When did B decide to visit the cousin?",
      options: [
        "During this conversation",
        "Before this conversation",
        "After the break ends",
      ],
      answer: "Before this conversation",
    },
    {
      context: "I’m not sure. Maybe I’ll join a cooking workshop.",
      question: "What does B say about the workshop?",
      options: [
        "It is a fixed plan",
        "It is impossible",
        "It is a possibility",
      ],
      answer: "It is a possibility",
    },
    {
      context: "We ___ rent a car, because we decided to take the bus.",
      question: "Which words complete the sentence?",
      options: ["aren’t going to", "don’t go to", "not going to"],
      answer: "aren’t going to",
    },
    {
      context: "You decide what to do tonight while you are speaking.",
      question: "Which sentence fits this situation?",
      options: [
        "I’m going to catch up on sleep.",
        "I’ll catch up on sleep.",
        "I catch up on sleep.",
      ],
      answer: "I’ll catch up on sleep.",
    },
  ],
} satisfies ConceptCheckData;
