import type { ConceptCheckData } from "../../../lesson-step-types";

export const conceptCheck = {
  type: "concept-check",
  slug: "check-meaning",
  label: "Check meaning",
  instruction: "Choose the answer. Use meaning, stance, and context—not only the grammar form.",
  questions: [
    {
      context: "We’re a typical nuclear family.",
      question: "Who lives in a nuclear family?",
      options: [
        "Parents and their children",
        "Parents, grandparents, aunts, and cousins",
        "Two families sharing one home",
      ],
      answer: "Parents and their children",
    },
    {
      context: "The big advantage was that someone was always available to help.",
      question: "What does the clause after was explain?",
      options: [
        "The advantage of Amira’s family arrangement",
        "The disadvantage of Amira’s family arrangement",
        "How many relatives lived nearby",
      ],
      answer: "The advantage of Amira’s family arrangement",
    },
    {
      context: "What I value most is that we support one another.",
      question: "What is the subject of the sentence?",
      options: ["What I value most", "we", "one another"],
      answer: "What I value most",
    },
    {
      context: "Both families value independence. One difference is that Amira grew up with more relatives.",
      question: "What does the second sentence do?",
      options: [
        "It contrasts two families.",
        "It describes one family only.",
        "It gives advice about families.",
      ],
      answer: "It contrasts two families.",
    },
    {
      context: "The only trouble with being in a two-income family is that we don’t spend much time together.",
      question: "What does the clause after is identify?",
      options: ["A disadvantage", "A solution", "A similarity"],
      answer: "A disadvantage",
    },
  ],
} satisfies ConceptCheckData;
