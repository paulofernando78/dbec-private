import type { ConceptCheckData } from "../../../lesson-step-types";

export const conceptCheck = {
  type: "concept-check",
  slug: "check-meaning",
  label: "Check meaning",
  instruction:
    "Check the meaning. Choose the answer that matches the situation.",
  questions: [
    {
      context: "Portuguese is spoken in Brazil.",
      question: "What does this sentence tell us?",
      options: [
        "A person is speaking Portuguese right now.",
        "Portuguese is the language people use in Brazil.",
        "People in Brazil are learning Portuguese.",
      ],
      answer: "Portuguese is the language people use in Brazil.",
    },
    {
      context: "Coffee is grown in Colombia.",
      question: "Why is by not used in this sentence?",
      options: [
        "Because the sentence is about the past",
        "Because the grower is unknown",
        "Because the people who grow it are general and not important",
      ],
      answer: "Because the people who grow it are general and not important",
    },
    {
      context: "Geothermal energy ___ in many Icelandic homes.",
      question: "Which words complete the sentence?",
      options: ["is used", "are used", "uses"],
      answer: "is used",
    },
    {
      context:
        "You are describing a general fact about a country, not one action happening now.",
      question: "Which sentence is appropriate?",
      options: [
        "Farmers are growing coffee in Colombia now.",
        "Coffee is being grown in Colombia by farmers.",
        "Coffee is grown in Colombia.",
      ],
      answer: "Coffee is grown in Colombia.",
    },
  ],
} satisfies ConceptCheckData;
