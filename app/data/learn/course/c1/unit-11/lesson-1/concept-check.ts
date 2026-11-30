import type { ConceptCheckData } from "../../../lesson-step-types";

export const conceptCheck = {
  type: "concept-check",
  slug: "check-meaning",
  label: "Check meaning",
  instruction:
    "Choose the answer that matches the meaning in context. Read the whole sentence, not only the highlighted words.",
  questions: [
    {
      context: "It was a hard-won, slow-burning success.",
      question: "What kind of success was it?",
      options: [
        "One that was never widely recognised.",
        "One achieved slowly through considerable effort.",
        "One that arrived suddenly and easily.",
      ],
      answer: "One achieved slowly through considerable effort.",
    },
    {
      context: "His campaign was evidence-based rather than intuitive.",
      question: "What does evidence-based tell us?",
      options: [
        "The method relied on personal instinct.",
        "The campaign used no documented sources.",
        "The method was built on data and research.",
      ],
      answer: "The method was built on data and research.",
    },
    {
      context: "Rather than pursuing the highest-profile opportunity, he chose quieter work.",
      question: "What did he avoid?",
      options: [
        "The opportunity with the most visibility.",
        "The work with the greatest impact.",
        "The collaboration he had already begun.",
      ],
      answer: "The opportunity with the most visibility.",
    },
    {
      context: "Only after years of incremental progress did the project gain recognition.",
      question: "What does the sentence emphasise?",
      options: [
        "The project never became known.",
        "Recognition arrived long after the work began.",
        "Recognition came almost immediately.",
      ],
      answer: "Recognition arrived long after the work began.",
    },
    {
      context: "Having spent a decade building partnerships, she influenced national policy.",
      question: "Which pattern does the sentence use?",
      options: [
        "Having + base verb, + main clause",
        "Have + past participle, + main clause",
        "Having + past participle, + main clause",
      ],
      answer: "Having + past participle, + main clause",
    },
  ],
} satisfies ConceptCheckData;
