import type { ConceptCheckData } from "../../../lesson-step-types";

export const conceptCheck = {
  type: "concept-check",
  slug: "check-meaning",
  label: "Check meaning",
  instruction:
    "Choose the answer that matches the meaning in context. Use the whole sentence, not only the highlighted words.",
  questions: [
    {
      context: "The clip is believed to have been edited.",
      question: "When did the editing happen, according to the sentence?",
      options: [
        "It is not possible to tell from the sentence.",
        "Before the clip was reported on.",
        "After the clip was reported on.",
      ],
      answer: "Before the clip was reported on.",
    },
    {
      context: "It has been suggested that the rumour spread because it flattered its readers.",
      question: "Who made the suggestion?",
      options: [
        "The person who started the rumour.",
        "Someone the sentence does not identify.",
        "The readers themselves.",
      ],
      answer: "Someone the sentence does not identify.",
    },
    {
      context: "The witness was alleged to have invented the details.",
      question: "What does alleged tell us?",
      options: [
        "The invention is claimed but not proved.",
        "The invention has been confirmed.",
        "The witness has admitted inventing them.",
      ],
      answer: "The invention is claimed but not proved.",
    },
    {
      context: "The claim is widely regarded as fabricated.",
      question: "What is the general view?",
      options: [
        "That it was invented rather than true.",
        "That it is certainly accurate.",
        "That nobody has formed an opinion.",
      ],
      answer: "That it was invented rather than true.",
    },
    {
      context: "Choose the sentence that reports an earlier action without naming the source.",
      question: "Which sentence is correct?",
      options: [
        "He is said to destroy the letters.",
        "He said to have destroyed the letters.",
        "He is said to have destroyed the letters.",
      ],
      answer: "He is said to have destroyed the letters.",
    },
  ],
} satisfies ConceptCheckData;
