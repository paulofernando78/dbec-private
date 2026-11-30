import type { ConceptCheckData } from "../../../lesson-step-types";

export const conceptCheck = {
  type: "concept-check",
  slug: "check-meaning",
  label: "Check meaning",
  instruction:
    "Check the meaning. Choose the answer that matches the situation.",
  questions: [
    {
      context: "You have to leave large backpacks downstairs.",
      question: "What kind of message is this?",
      options: [
        "A rule that visitors must follow",
        "A choice that visitors can make",
        "A friendly suggestion with no obligation",
      ],
      answer: "A rule that visitors must follow",
    },
    {
      context: "You don’t have to leave your camera at the desk.",
      question: "What does this sentence mean?",
      options: [
        "You can’t leave your camera at the desk.",
        "You must leave your camera at the desk.",
        "You don’t need to leave your camera at the desk.",
      ],
      answer: "You don’t need to leave your camera at the desk.",
    },
    {
      context: "Drinks ___ in the galleries, so please leave them in the café.",
      question: "Which words complete the sentence?",
      options: ["don’t have to", "aren’t allowed", "can’t allowed"],
      answer: "aren’t allowed",
    },
    {
      context:
        "You want to say that something is prohibited, not just unnecessary.",
      question: "Which sentence says it is prohibited?",
      options: [
        "You don’t have to touch the exhibits.",
        "You’re allowed to touch the exhibits.",
        "You can’t touch the exhibits.",
      ],
      answer: "You can’t touch the exhibits.",
    },
  ],
} satisfies ConceptCheckData;
