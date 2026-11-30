import type { ConceptCheckData } from "../../../lesson-step-types";

export const conceptCheck = {
  type: "concept-check",
  slug: "check-meaning",
  label: "Check meaning",
  instruction: "Choose the answer. Use meaning, stance, and context—not only the grammar form.",
  questions: [
    {
      context: "More employees are being allowed to work remotely.",
      question: "What does are being allowed emphasise?",
      options: [
        "The change is still in progress.",
        "The change was completed years ago.",
        "The employees made the decision themselves.",
      ],
      answer: "The change is still in progress.",
    },
    {
      context: "Cloud access has also been expanded, so files can be opened from almost anywhere.",
      question: "Why is the present perfect passive used?",
      options: [
        "A recent change with a result that matters now",
        "An action happening at this exact moment",
        "A plan that has not been approved yet",
      ],
      answer: "A recent change with a result that matters now",
    },
    {
      context: "The company says stronger security controls will be introduced next month.",
      question: "Who will introduce the controls?",
      options: [
        "It is not stated; the focus is on the controls.",
        "The employees, according to the company.",
        "Nora, because she raised the topic.",
      ],
      answer: "It is not stated; the focus is on the controls.",
    },
    {
      context: "Routine tasks are going to be automated.",
      question: "How does this differ from will be automated?",
      options: [
        "It presents automation as already planned or expected.",
        "It describes an action that has finished.",
        "It means people will automate tasks themselves.",
      ],
      answer: "It presents automation as already planned or expected.",
    },
    {
      context: "Technology can improve access, provided that users are protected.",
      question: "What does provided that mean?",
      options: ["Only if", "Even though", "As a result"],
      answer: "Only if",
    },
  ],
} satisfies ConceptCheckData;
