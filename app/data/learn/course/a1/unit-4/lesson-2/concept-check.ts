import type { ConceptCheckData } from "../../../lesson-step-types";

export const conceptCheck = {
  type: "concept-check",
  slug: "check-meaning",
  label: "Check meaning",
  instruction:
    "Check the meaning. Choose the answer that matches the situation.",
  questions: [
    {
      context: "It’s raining, and it’s windy.",
      question: "What is the weather like now?",
      options: ["Snowy and cold", "Rainy and windy", "Sunny and warm"],
      answer: "Rainy and windy",
    },
    {
      context:
        "A: Is Maya wearing a jacket? B: No, she isn’t. She’s wearing a sweater.",
      question: "What is Maya wearing?",
      options: ["A sweater", "A jacket", "Gloves"],
      answer: "A sweater",
    },
    {
      context: "___ wearing a raincoat. (I)",
      question: "Which words complete the sentence?",
      options: ["I", "I are", "I’m"],
      answer: "I’m",
    },
    {
      context: "You are outside in the rain and you describe the weather now.",
      question: "Which sentence is correct?",
      options: ["It rains.", "It’s raining.", "It’s rain."],
      answer: "It’s raining.",
    },
  ],
} satisfies ConceptCheckData;
