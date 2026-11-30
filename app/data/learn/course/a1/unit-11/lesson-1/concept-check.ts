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
        "Are you going to go out? — No, I’m not. I’m going to stay home.",
      question: "What is the plan?",
      options: ["To go out", "To stay home", "To visit family"],
      answer: "To stay home",
    },
    {
      context:
        "Is Maya going to drive? — No, she isn’t. She’s going to take the bus.",
      question: "How is Maya going to travel?",
      options: ["By train", "By car", "By bus"],
      answer: "By bus",
    },
    {
      context: "Are you ___ anything on Saturday?",
      question: "Which words complete the question?",
      options: ["going to do", "go to doing", "going do"],
      answer: "going to do",
    },
    {
      context:
        "I visit my family every Sunday. — I’m going to visit my family next Sunday.",
      question: "Which sentence is about a future plan?",
      options: [
        "I visit my family every Sunday.",
        "I’m going to visit my family next Sunday.",
        "I visited my family last Sunday.",
      ],
      answer: "I’m going to visit my family next Sunday.",
    },
  ],
} satisfies ConceptCheckData;
