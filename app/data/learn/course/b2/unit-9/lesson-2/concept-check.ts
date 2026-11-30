import type { ConceptCheckData } from "../../../lesson-step-types";

export const conceptCheck = {
  type: "concept-check",
  slug: "check-meaning",
  label: "Check meaning",
  instruction: "Choose the answer. Use meaning, stance, and context—not only the grammar form.",
  questions: [
    {
      context: "I didn’t use to like change, but moving abroad made me more independent.",
      question: "What does didn’t use to like tell us?",
      options: [
        "She disliked change in the past but not now.",
        "She has never liked change at any time.",
        "She likes change only on special occasions.",
      ],
      answer: "She disliked change in the past but not now.",
    },
    {
      context: "We would sit outside for hours and talk about our plans.",
      question: "What does would express here?",
      options: [
        "A repeated past habit",
        "A polite request in the present",
        "A present possibility",
      ],
      answer: "A repeated past habit",
    },
    {
      context: "I used to be shy. Not: I would be shy.",
      question: "Why is would not used in the second sentence?",
      options: [
        "Because be describes a past state, not a repeated action.",
        "Because shy is a comparative adjective.",
        "Because the sentence needs a past perfect form.",
      ],
      answer: "Because be describes a past state, not a repeated action.",
    },
    {
      context: "Familiar routines can keep you out of trouble while you’re adjusting.",
      question: "What does keep you out of trouble mean?",
      options: [
        "Help you avoid problems",
        "Punish you for small mistakes",
        "Keep you busy with extra work",
      ],
      answer: "Help you avoid problems",
    },
    {
      context: "How did you stay connected after you moved?",
      question: "Which expression keeps the same meaning as stay connected?",
      options: ["keep in touch", "keep expenses down", "keep up with"],
      answer: "keep in touch",
    },
  ],
} satisfies ConceptCheckData;
