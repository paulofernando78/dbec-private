import type { ConceptCheckData } from "../../../lesson-step-types";

export const conceptCheck = {
  type: "concept-check",
  slug: "check-meaning",
  label: "Check meaning",
  instruction: "Choose the answer. Use meaning, stance, and context—not only the grammar form.",
  questions: [
    {
      context: "We were supposed to test the video before the clients arrived, but nobody did.",
      question: "What does were supposed to tell us about the test?",
      options: [
        "It was expected, but it did not happen.",
        "It was optional, so nobody wanted to do it.",
        "It happened, but much later than planned.",
      ],
      answer: "It was expected, but it did not happen.",
    },
    {
      context: "I didn’t need to wait for the manager’s permission to mention it.",
      question: "What does Tara mean?",
      options: [
        "Waiting for permission was unnecessary.",
        "She was not allowed to mention it at all.",
        "She had to wait, and she waited patiently.",
      ],
      answer: "Waiting for permission was unnecessary.",
    },
    {
      context: "You should have spoken up. We might have avoided the delay.",
      question: "How does Ben respond to Tara?",
      options: [
        "He criticizes something she did not do.",
        "He praises her for staying silent.",
        "He asks her to speak up in future meetings only.",
      ],
      answer: "He criticizes something she did not do.",
    },
    {
      context: "The technical team had to check the equipment.",
      question: "What does had to tell us?",
      options: [
        "Checking the equipment was a real requirement.",
        "Checking the equipment was optional.",
        "The team was not allowed to check the equipment.",
      ],
      answer: "Checking the equipment was a real requirement.",
    },
    {
      context: "We need to identify the problem before we can solve it.",
      question: "What does identify the problem mean here?",
      options: [
        "Find out exactly what is wrong",
        "Make the problem worse",
        "Decide to ignore the problem",
      ],
      answer: "Find out exactly what is wrong",
    },
  ],
} satisfies ConceptCheckData;
