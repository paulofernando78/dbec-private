import type { ConceptCheckData } from "../../../lesson-step-types";

export const conceptCheck = {
  type: "concept-check",
  slug: "check-meaning",
  label: "Check meaning",
  instruction:
    "Check the meaning. Choose the answer that matches the situation.",
  questions: [
    {
      context:
        "If I complete the design course, I’ll qualify for an internship.",
      question: "What does the speaker mean?",
      options: [
        "The speaker has already completed the course.",
        "Completing the course is a possible condition for the internship.",
        "The speaker qualified for the internship last year.",
      ],
      answer:
        "Completing the course is a possible condition for the internship.",
    },
    {
      context:
        "If I get the internship, I may work with an international team.",
      question: "How sure is the speaker about working with that team?",
      options: [
        "Completely sure",
        "Almost certain",
        "Not sure; it is only possible",
      ],
      answer: "Not sure; it is only possible",
    },
    {
      context: "If my English ___, I might apply for a position abroad.",
      question: "Which word completes the sentence?",
      options: ["will improve", "improves", "would improve"],
      answer: "improves",
    },
    {
      context:
        "You expect this consequence to happen; you are not just saying it is possible.",
      question: "Which sentence is appropriate?",
      options: [
        "If I work with that team, I’ll practice English every day.",
        "If I work with that team, I may practice English every day.",
        "If I work with that team, I might practice English every day.",
      ],
      answer: "If I work with that team, I’ll practice English every day.",
    },
  ],
} satisfies ConceptCheckData;
