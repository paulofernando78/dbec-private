import type { ConceptCheckData } from "../../../lesson-step-types";

export const conceptCheck = {
  type: "concept-check",
  slug: "check-meaning",
  label: "Check meaning",
  instruction:
    "Check the meaning. Choose the answer that matches the situation.",
  questions: [
    {
      context: "You should have backed up your files.",
      question: "When did the problem happen?",
      options: ["In the future", "Before now, in the past", "At this moment"],
      answer: "Before now, in the past",
    },
    {
      context:
        "What would you have done? — I would have contacted technical support.",
      question: "What is the second speaker doing?",
      options: [
        "Describing what really happened",
        "Giving an instruction for next time",
        "Imagining a different response to a past situation",
      ],
      answer: "Imagining a different response to a past situation",
    },
    {
      context:
        "You ___ the warning message. Now the final version of the file is gone.",
      question: "Which words complete the sentence?",
      options: [
        "shouldn’t have ignored",
        "shouldn’t ignore",
        "shouldn’t have ignore",
      ],
      answer: "shouldn’t have ignored",
    },
    {
      context:
        "Your colleague lost a file last night and asks for advice about that problem.",
      question: "Which reply is about the past?",
      options: [
        "You should back up your files.",
        "You should be backing up your files.",
        "You should have backed up your files.",
      ],
      answer: "You should have backed up your files.",
    },
  ],
} satisfies ConceptCheckData;
