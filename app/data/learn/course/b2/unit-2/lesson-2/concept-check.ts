import type { ConceptCheckData } from "../../../lesson-step-types";

export const conceptCheck = {
  type: "concept-check",
  slug: "check-meaning",
  label: "Check meaning",
  instruction: "Choose the answer. Use meaning, stance, and context—not only the grammar form.",
  questions: [
    {
      context: "Some people are positive they saw an unidentified aircraft.",
      question: "How certain are these people?",
      options: [
        "They are completely sure.",
        "They think it is one possibility.",
        "They have no idea what they saw.",
      ],
      answer: "They are completely sure.",
    },
    {
      context: "The lights could have come from a drone show.",
      question: "How does Maya present this idea?",
      options: [
        "As one possible explanation",
        "As the only logical explanation",
        "As an explanation she rejects",
      ],
      answer: "As one possible explanation",
    },
    {
      context: "The authorities can’t have missed something that bright.",
      question: "What does Jon mean?",
      options: [
        "It is impossible that they missed it.",
        "They may have missed it.",
        "They were told not to look at it.",
      ],
      answer: "It is impossible that they missed it.",
    },
    {
      context: "They might have been testing military equipment.",
      question: "What does the continuous form emphasize?",
      options: [
        "An activity that was in progress in the past",
        "A single finished action",
        "A habit that still continues today",
      ],
      answer: "An activity that was in progress in the past",
    },
    {
      context: "The video might have been edited before it was posted.",
      question: "Why does the speaker use the passive?",
      options: [
        "The focus is on what may have happened to the video.",
        "The speaker names the person responsible.",
        "The action is presented as certain.",
      ],
      answer: "The focus is on what may have happened to the video.",
    },
  ],
} satisfies ConceptCheckData;
