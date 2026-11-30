import type { ConceptCheckData } from "../../../lesson-step-types";

export const conceptCheck = {
  type: "concept-check",
  slug: "check-meaning",
  label: "Check meaning",
  instruction: "Choose the answer. Use meaning, stance, and context—not only the grammar form.",
  questions: [
    {
      context:
        "Leah impressed me. She’s a curious, perceptive person able to notice details that others miss.",
      question: "What does able to notice details tell us about Leah?",
      options: [
        "It describes a quality she has now.",
        "It says she noticed details only in the past.",
        "It means she is training to notice details.",
      ],
      answer: "It describes a quality she has now.",
    },
    {
      context:
        "Still, we need someone willing to explore unfamiliar ideas, not just follow established methods.",
      question: "What does willing to explore unfamiliar ideas describe?",
      options: [
        "A person’s attitude toward new approaches",
        "A method the team has already rejected",
        "A finished action in the past",
      ],
      answer: "A person’s attitude toward new approaches",
    },
    {
      context: "Leah also described a project requiring both patience and resourcefulness.",
      question: "What does requiring both patience and resourcefulness mean here?",
      options: [
        "The project needed both qualities from the people doing it.",
        "The project was cancelled because the qualities were missing.",
        "The project taught both qualities to Leah.",
      ],
      answer: "The project needed both qualities from the people doing it.",
    },
    {
      context: "Someone able to think quickly could be a good surgeon.",
      question: "Why is there no who is before able to think quickly?",
      options: [
        "The relative pronoun and be are left out in a reduced clause.",
        "Because able is a past participle.",
        "Because the sentence describes the past.",
      ],
      answer: "The relative pronoun and be are left out in a reduced clause.",
    },
    {
      context: "A person looking for adventure might enjoy investigative work.",
      question: "Which full clause has the same meaning?",
      options: [
        "A person who is looking for adventure",
        "A person who was looked for by adventure",
        "A person who has found adventure",
      ],
      answer: "A person who is looking for adventure",
    },
  ],
} satisfies ConceptCheckData;
