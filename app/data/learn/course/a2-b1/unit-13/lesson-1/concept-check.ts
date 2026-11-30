import type { ConceptCheckData } from "../../../lesson-step-types";

export const conceptCheck = {
  type: "concept-check",
  slug: "check-meaning",
  label: "Check meaning",
  instruction:
    "Check the meaning. Choose the answer that matches the situation.",
  questions: [
    {
      context: "I think the new cooking show is relaxing.",
      question: "What does relaxing describe?",
      options: [
        "The effect the show has on viewers",
        "The way the chef feels",
        "The length of each episode",
      ],
      answer: "The effect the show has on viewers",
    },
    {
      context:
        "The mystery novel seems confusing at first, but I’m still confused by the first chapter.",
      question: "Which sentence matches the situation?",
      options: [
        "The novel feels lost, and the reader is hard to follow.",
        "The novel and the reader are both easy to understand.",
        "The novel is hard to follow, and the reader feels lost.",
      ],
      answer: "The novel is hard to follow, and the reader feels lost.",
    },
    {
      context:
        "The documentary is about wildlife rescuers, and I feel ___ after watching it.",
      question: "Which word completes the sentence?",
      options: ["inspiring", "inspired", "inspire"],
      answer: "inspired",
    },
    {
      context: "You want to describe how the audience felt during the film.",
      question: "Which sentence is appropriate?",
      options: [
        "The audience was bored during the film.",
        "The audience was boring during the film.",
        "The film was bored during the audience.",
      ],
      answer: "The audience was bored during the film.",
    },
  ],
} satisfies ConceptCheckData;
