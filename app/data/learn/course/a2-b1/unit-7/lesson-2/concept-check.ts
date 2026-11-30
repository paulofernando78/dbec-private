import type { ConceptCheckData } from "../../../lesson-step-types";

export const conceptCheck = {
  type: "concept-check",
  slug: "check-meaning",
  label: "Check meaning",
  instruction:
    "Check the meaning. Choose the answer that matches the situation.",
  questions: [
    {
      context: "Remember to lock your screen when you leave your desk.",
      question: "What does the speaker want?",
      options: [
        "The listener should lock the screen.",
        "The listener locked the screen.",
        "The listener should not use a screen.",
      ],
      answer: "The listener should lock the screen.",
    },
    {
      context: "Try not to share your location publicly.",
      question: "What is the speaker suggesting?",
      options: [
        "Post the location on social media.",
        "Keep the location secret from everyone.",
        "Avoid sharing the location publicly.",
      ],
      answer: "Avoid sharing the location publicly.",
    },
    {
      context: "Don’t forget ___ your privacy settings once a month.",
      question: "Which word completes the reminder?",
      options: ["check", "to check", "checking"],
      answer: "to check",
    },
    {
      context:
        "You want to remind a coworker about an important security step they might overlook.",
      question: "Which sentence is the reminder?",
      options: [
        "You mustn’t enable two-factor authentication.",
        "You don’t have to enable two-factor authentication.",
        "Be sure to enable two-factor authentication.",
      ],
      answer: "Be sure to enable two-factor authentication.",
    },
  ],
} satisfies ConceptCheckData;
