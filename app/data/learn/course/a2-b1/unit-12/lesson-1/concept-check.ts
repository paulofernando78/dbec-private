import type { ConceptCheckData } from "../../../lesson-step-types";

export const conceptCheck = {
  type: "concept-check",
  slug: "check-meaning",
  label: "Check meaning",
  instruction:
    "Check the meaning. Choose the answer that matches the situation.",
  questions: [
    {
      context: "I was waiting for the bus when a cyclist dropped a bag.",
      question: "Which action was in progress?",
      options: [
        "The cyclist dropping the bag",
        "Waiting for the bus",
        "Catching the next bus",
      ],
      answer: "Waiting for the bus",
    },
    {
      context: "We were crossing the bridge when the storm started.",
      question: "Which action interrupted the other?",
      options: [
        "The storm starting",
        "Crossing the bridge",
        "Walking downtown afterwards",
      ],
      answer: "The storm starting",
    },
    {
      context: "While I ___ photos, my phone slipped out of my hand.",
      question: "Which words complete the sentence?",
      options: ["took", "was taking", "were taking"],
      answer: "was taking",
    },
    {
      context:
        "You want to describe the longer background action, not the short event that interrupted it.",
      question: "Which sentence is appropriate?",
      options: [
        "While the storm started, we crossed the bridge.",
        "We crossed the bridge when the storm was starting.",
        "We were crossing the bridge when the storm started.",
      ],
      answer: "We were crossing the bridge when the storm started.",
    },
  ],
} satisfies ConceptCheckData;
