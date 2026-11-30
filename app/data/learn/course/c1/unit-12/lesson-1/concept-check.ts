import type { ConceptCheckData } from "../../../lesson-step-types";

export const conceptCheck = {
  type: "concept-check",
  slug: "check-meaning",
  label: "Check meaning",
  instruction:
    "Choose the answer that matches the meaning in context. Use the whole sentence, not only the highlighted words.",
  questions: [
    {
      context: "Had we scaled faster, we would have lost our reputation.",
      question: "What does the sentence tell us?",
      options: [
        "They scaled faster and lost their reputation.",
        "They are planning to scale faster next year.",
        "They did not scale faster, and they kept their reputation.",
      ],
      answer: "They did not scale faster, and they kept their reputation.",
    },
    {
      context: "Were demand to fall suddenly, we would be exposed.",
      question: "How does the speaker view a fall in demand?",
      options: [
        "It has already happened.",
        "It is certain to happen next month.",
        "It is a real possibility, but not the current situation.",
      ],
      answer: "It is a real possibility, but not the current situation.",
    },
    {
      context:
        "Should the partnership proceed, we will need a shared strategy.",
      question: "What does should mean here?",
      options: [
        "If the partnership happens",
        "The partnership ought to happen",
        "The partnership should be cancelled",
      ],
      answer: "If the partnership happens",
    },
    {
      context:
        "The team worked through several prototypes before arriving at a viable design.",
      question: "What did the team do?",
      options: [
        "They examined the prototypes one by one until they found a workable design.",
        "They rejected every prototype without testing it.",
        "They built one prototype and stopped there.",
      ],
      answer:
        "They examined the prototypes one by one until they found a workable design.",
    },
    {
      context: "___ the deal proceed, both companies will need a shared plan.",
      question: "Which word completes the sentence?",
      options: [
        "Should",
        "Would",
        "Had",
      ],
      answer: "Should",
    },
  ],
} satisfies ConceptCheckData;
