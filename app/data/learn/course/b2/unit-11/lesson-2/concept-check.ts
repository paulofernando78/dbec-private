import type { ConceptCheckData } from "../../../lesson-step-types";

export const conceptCheck = {
  type: "concept-check",
  slug: "check-meaning",
  label: "Check meaning",
  instruction: "Choose the answer. Use meaning, stance, and context—not only the grammar form.",
  questions: [
    {
      context: "I wish I had enough courage to apply for a leadership role now.",
      question: "What does this sentence express?",
      options: [
        "A present situation he wants to be different",
        "A past decision he is happy with",
        "A future plan he has already arranged",
      ],
      answer: "A present situation he wants to be different",
    },
    {
      context: "I wish I’d accepted a volunteer position abroad.",
      question: "Did Samira accept the position?",
      options: [
        "No, and she regrets not accepting it.",
        "Yes, and she would accept it again.",
        "No, and she is glad she refused it.",
      ],
      answer: "No, and she regrets not accepting it.",
    },
    {
      context: "If I’d gone, I could have become more independent and tolerant.",
      question: "What is this sentence imagining?",
      options: [
        "A different result from a past decision that did not happen",
        "A real change that happened while she was abroad",
        "A plan she is making for the coming year",
      ],
      answer: "A different result from a past decision that did not happen",
    },
    {
      context: "If only you were less hard on yourself.",
      question: "How does if only make this wish sound?",
      options: [
        "Stronger and more emphatic than I wish",
        "More polite and less personal than I wish",
        "Certain to happen in the near future",
      ],
      answer: "Stronger and more emphatic than I wish",
    },
    {
      context: "You’re more resilient than you realize.",
      question: "What does resilient mean here?",
      options: [
        "Able to recover from difficulty",
        "Eager to avoid responsibility",
        "Careful about other people’s feelings",
      ],
      answer: "Able to recover from difficulty",
    },
  ],
} satisfies ConceptCheckData;
