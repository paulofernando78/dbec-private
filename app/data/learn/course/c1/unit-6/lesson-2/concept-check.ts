import type { ConceptCheckData } from "../../../lesson-step-types";

export const conceptCheck = {
  type: "concept-check",
  slug: "check-meaning",
  label: "Check meaning",
  instruction:
    "Choose the answer that matches the meaning in context. Use the whole sentence, not only the highlighted words.",
  questions: [
    {
      context: "A seasoned performer will treat a flat show as information.",
      question: "What does will indicate here?",
      options: [
        "A polite request.",
        "A promise about the future.",
        "Typical behaviour.",
      ],
      answer: "Typical behaviour.",
    },
    {
      context: "At twenty-two I would rehearse for hours before every show.",
      question: "What does would describe?",
      options: [
        "A future arrangement.",
        "A repeated habit in the past.",
        "A hypothetical situation now.",
      ],
      answer: "A repeated habit in the past.",
    },
    {
      context: "She got her big break at thirty, after years of session work.",
      question: "What happened to her?",
      options: [
        "She stopped performing professionally.",
        "She received the opportunity that brought wide attention.",
        "She broke a recording contract.",
      ],
      answer: "She received the opportunity that brought wide attention.",
    },
    {
      context: "His overnight success followed twelve years of paying his dues.",
      question: "What does the sentence suggest?",
      options: [
        "He became famous in a single night without effort.",
        "Fame came after long unrecognised work.",
        "He avoided unglamorous jobs whenever possible.",
      ],
      answer: "Fame came after long unrecognised work.",
    },
    {
      context: "Ask any session player and they will tell you stamina matters.",
      question: "What is the function of will tell?",
      options: [
        "It reports a conversation in the past.",
        "It states a general truth.",
        "It predicts one specific future event.",
      ],
      answer: "It states a general truth.",
    },
  ],
} satisfies ConceptCheckData;
